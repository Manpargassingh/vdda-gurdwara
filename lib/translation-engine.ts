// Framework-agnostic engine that translates the whole rendered page in place.
//
// It walks the DOM for text nodes and user-facing attributes, swaps English for
// the translated language, keeps the originals so it can restore them, and uses
// a MutationObserver so content added after the first pass (dynamic UI, client
// navigation) is translated in real time too.
//
// React talks to this through `useSyncExternalStore`, which keeps all the
// imperative DOM work out of component render/effect bodies.

import { translateBatch } from "@/lib/translate";

export type Language = "en" | "pa";

const STORAGE_KEY = "gck-language";

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "TEXTAREA",
  "SVG",
  "PATH"
]);

const TEXT_ATTRS = ["placeholder", "title", "aria-label", "alt"];

// Any Gurmukhi character means the text is already Punjabi — leave it alone.
const GURMUKHI_RE = /[਀-੿]/;
// Only translate strings that actually contain Latin letters.
const HAS_LETTERS_RE = /[A-Za-z]/;

type Snapshot = { lang: Language; pending: boolean };

function isTranslatableText(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length === 0) return false;
  if (GURMUKHI_RE.test(trimmed)) return false;
  if (!HAS_LETTERS_RE.test(trimmed)) return false;
  return true;
}

function shouldSkipElement(el: Element | null): boolean {
  let node: Element | null = el;
  while (node) {
    if (SKIP_TAGS.has(node.tagName)) return true;
    if (node.hasAttribute("data-no-translate")) return true;
    if (node.classList.contains("gurmukhi")) return true;
    if (node.classList.contains("brand-mark")) return true;
    node = node.parentElement;
  }
  return false;
}

class TranslationEngine {
  private lang: Language = "en";
  private pendingCount = 0;
  private snapshot: Snapshot = { lang: "en", pending: false };
  private listeners = new Set<() => void>();

  private textOriginals = new Map<Text, string>();
  private textTranslated = new WeakMap<Text, string>();
  private attrOriginals = new Map<
    number,
    { el: Element; attr: string; original: string }
  >();
  private attrSeq = 0;

  private observer: MutationObserver | null = null;
  private runId = 0;
  private initialized = false;

  // ---- external-store API ----

  getSnapshot = (): Snapshot => this.snapshot;

  getServerSnapshot = (): Snapshot => ({ lang: "en", pending: false });

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private emit() {
    const pending = this.pendingCount > 0;
    if (this.snapshot.lang === this.lang && this.snapshot.pending === pending) {
      return;
    }
    this.snapshot = { lang: this.lang, pending };
    this.listeners.forEach((l) => l());
  }

  // ---- public control ----

  /** Read any saved preference and apply it. Safe to call repeatedly. */
  init() {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;
    let saved: Language = "en";
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "pa" || stored === "en") saved = stored;
    } catch {
      /* ignore */
    }
    if (saved !== this.lang) this.setLanguage(saved);
  }

  setLanguage(next: Language) {
    if (typeof window === "undefined") return;
    if (next === this.lang) return;
    this.lang = next;
    document.documentElement.lang = next === "pa" ? "pa" : "en";
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    this.emit();

    if (next === "pa") {
      this.ensureObserver();
      void this.translateRoot(document.body).then(() => this.connectObserver());
    } else {
      this.observer?.disconnect();
      this.restore();
    }
  }

  // ---- internals ----

  private ensureObserver() {
    if (this.observer) return;
    this.observer = new MutationObserver((mutations) => {
      if (this.lang !== "pa") return;
      const roots = new Set<Node>();
      for (const m of mutations) {
        if (m.type === "childList") {
          m.addedNodes.forEach((n) => {
            if (n.nodeType === Node.ELEMENT_NODE) roots.add(n);
            else if (n.nodeType === Node.TEXT_NODE && n.parentElement) {
              roots.add(n.parentElement);
            }
          });
        } else if (m.type === "characterData" && m.target.parentElement) {
          roots.add(m.target.parentElement);
        } else if (m.type === "attributes" && m.target instanceof Element) {
          roots.add(m.target);
        }
      }
      roots.forEach((root) => void this.translateRoot(root));
    });
  }

  private connectObserver() {
    if (this.lang !== "pa") return;
    this.observer?.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: TEXT_ATTRS
    });
  }

  private collect(root: Node) {
    const textNodes: Text[] = [];
    const attrTargets: { el: Element; attr: string; value: string }[] = [];

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const text = node as Text;
        const parent = text.parentElement;
        if (!parent || shouldSkipElement(parent)) return NodeFilter.FILTER_REJECT;
        if (!isTranslatableText(text.nodeValue ?? "")) {
          return NodeFilter.FILTER_REJECT;
        }
        if (this.textTranslated.get(text) === text.nodeValue) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let current = walker.nextNode();
    while (current) {
      textNodes.push(current as Text);
      current = walker.nextNode();
    }

    const elements: Element[] = [];
    if (root instanceof Element) elements.push(root);
    if (root instanceof Element || root instanceof Document) {
      root.querySelectorAll("*").forEach((el) => elements.push(el));
    }
    for (const el of elements) {
      if (shouldSkipElement(el)) continue;
      for (const attr of TEXT_ATTRS) {
        const value = el.getAttribute(attr);
        if (value && isTranslatableText(value)) {
          attrTargets.push({ el, attr, value });
        }
      }
    }

    return { textNodes, attrTargets };
  }

  private async translateRoot(root: Node) {
    if (this.lang !== "pa") return;
    const { textNodes, attrTargets } = this.collect(root);

    const strings = new Set<string>();
    textNodes.forEach((n) => {
      if (n.nodeValue) strings.add(n.nodeValue);
    });
    attrTargets.forEach((a) => strings.add(a.value));
    if (strings.size === 0) return;

    const runId = ++this.runId;
    this.pendingCount += 1;
    this.emit();
    try {
      const map = await translateBatch(Array.from(strings), "pa");
      if (this.lang !== "pa") return;

      this.observer?.disconnect();

      for (const node of textNodes) {
        const original = node.nodeValue;
        if (!original) continue;
        const translated = map.get(original);
        if (translated && translated !== original) {
          if (!this.textOriginals.has(node)) {
            this.textOriginals.set(node, original);
          }
          node.nodeValue = translated;
          this.textTranslated.set(node, translated);
        }
      }

      for (const { el, attr, value } of attrTargets) {
        const translated = map.get(value);
        if (translated && translated !== value) {
          this.attrOriginals.set(this.attrSeq++, { el, attr, original: value });
          el.setAttribute(attr, translated);
        }
      }

      this.connectObserver();
    } finally {
      this.pendingCount = Math.max(0, this.pendingCount - 1);
      void runId;
      this.emit();
    }
  }

  private restore() {
    this.observer?.disconnect();
    for (const [node, original] of this.textOriginals) {
      node.nodeValue = original;
    }
    this.textOriginals.clear();
    this.textTranslated = new WeakMap<Text, string>();

    for (const { el, attr, original } of this.attrOriginals.values()) {
      el.setAttribute(attr, original);
    }
    this.attrOriginals.clear();
  }
}

// One engine for the whole client session.
export const translationEngine = new TranslationEngine();
