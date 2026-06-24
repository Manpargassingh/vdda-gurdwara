// Client-side translation helper. Talks to /api/translate, with an in-memory
// cache plus a persistent localStorage cache so repeated toggles are instant
// and we never re-translate the same string twice.

const STORAGE_PREFIX = "gck-translation-cache:";

const memoryCache = new Map<string, string>();

function storageKey(text: string, target: string) {
  return `${STORAGE_PREFIX}${target}:${text}`;
}

function readPersisted(text: string, target: string): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const value = window.localStorage.getItem(storageKey(text, target));
    return value === null ? undefined : value;
  } catch {
    return undefined;
  }
}

function writePersisted(text: string, target: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(text, target), value);
  } catch {
    // Quota or privacy mode — ignore, the in-memory cache still helps.
  }
}

/**
 * Translate a batch of strings to the target language.
 * Returns a Map of original -> translated. Cached strings are resolved without
 * a network call; only the remaining unique strings are sent to the API.
 */
export async function translateBatch(
  texts: string[],
  target = "pa"
): Promise<Map<string, string>> {
  const result = new Map<string, string>();
  const toFetch: string[] = [];

  for (const text of texts) {
    if (result.has(text)) continue;

    const mem = memoryCache.get(`${target}:${text}`);
    if (mem !== undefined) {
      result.set(text, mem);
      continue;
    }

    const persisted = readPersisted(text, target);
    if (persisted !== undefined) {
      memoryCache.set(`${target}:${text}`, persisted);
      result.set(text, persisted);
      continue;
    }

    if (!toFetch.includes(text)) toFetch.push(text);
  }

  if (toFetch.length === 0) return result;

  // Chunk requests so no single POST is too large.
  const CHUNK = 100;
  for (let i = 0; i < toFetch.length; i += CHUNK) {
    const chunk = toFetch.slice(i, i + CHUNK);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: chunk, target })
      });
      if (!res.ok) throw new Error(`Translate request failed: ${res.status}`);
      const data = (await res.json()) as { translations?: string[] };
      const translations = data.translations ?? [];
      chunk.forEach((text, index) => {
        const translated = translations[index] ?? text;
        memoryCache.set(`${target}:${text}`, translated);
        writePersisted(text, target, translated);
        result.set(text, translated);
      });
    } catch (error) {
      console.error("translateBatch chunk failed:", error);
      // Fall back to original text so the page stays readable.
      chunk.forEach((text) => result.set(text, text));
    }
  }

  return result;
}
