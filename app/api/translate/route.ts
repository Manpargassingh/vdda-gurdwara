import { NextResponse } from "next/server";

export const runtime = "nodejs";
// Cache successful responses on the edge/CDN for a day; translations are stable.
export const revalidate = false;

type TranslateBody = {
  q?: unknown;
  target?: unknown;
  source?: unknown;
};

// Simple in-memory cache shared across requests on the same server instance.
const cache = new Map<string, string>();
const MAX_CACHE = 5000;

function cacheKey(text: string, source: string, target: string) {
  return `${source}|${target}|${text}`;
}

async function translateOne(
  text: string,
  source: string,
  target: string
): Promise<string> {
  const key = cacheKey(text, source, target);
  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  // Google's free, key-less translate endpoint. Called server-side to avoid
  // browser CORS restrictions.
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx" +
    `&sl=${encodeURIComponent(source)}&tl=${encodeURIComponent(target)}` +
    `&dt=t&q=${encodeURIComponent(text)}`;

  const res = await fetch(url, {
    headers: {
      // A browser-like UA keeps the public endpoint happy.
      "User-Agent":
        "Mozilla/5.0 (compatible; GurdwaraSite/1.0; +https://gurdwaracharankanwal.org)"
    }
  });

  if (!res.ok) {
    throw new Error(`Upstream translate failed: ${res.status}`);
  }

  const data = (await res.json()) as unknown;
  // Response shape: [ [ [translatedChunk, originalChunk, ...], ... ], ... ]
  let translated = text;
  if (Array.isArray(data) && Array.isArray(data[0])) {
    translated = (data[0] as unknown[])
      .map((chunk) =>
        Array.isArray(chunk) && typeof chunk[0] === "string" ? chunk[0] : ""
      )
      .join("");
  }

  if (translated) {
    if (cache.size >= MAX_CACHE) {
      // Drop the oldest entry to keep memory bounded.
      const firstKey = cache.keys().next().value;
      if (firstKey !== undefined) cache.delete(firstKey);
    }
    cache.set(key, translated);
  }

  return translated || text;
}

export async function POST(request: Request) {
  let body: TranslateBody;
  try {
    body = (await request.json()) as TranslateBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const target = typeof body.target === "string" ? body.target : "pa";
  const source = typeof body.source === "string" ? body.source : "en";

  const items = Array.isArray(body.q)
    ? body.q.filter((item): item is string => typeof item === "string")
    : typeof body.q === "string"
      ? [body.q]
      : [];

  if (items.length === 0) {
    return NextResponse.json({ translations: [] });
  }

  if (items.length > 200) {
    return NextResponse.json(
      { error: "Too many segments in one request (max 200)" },
      { status: 400 }
    );
  }

  try {
    // Translate unique strings once, then map back to the input order.
    const unique = Array.from(new Set(items));
    const results = await Promise.all(
      unique.map(async (text) => {
        try {
          return [text, await translateOne(text, source, target)] as const;
        } catch {
          // On failure, fall back to the original text for that segment.
          return [text, text] as const;
        }
      })
    );
    const map = new Map(results);
    const translations = items.map((text) => map.get(text) ?? text);
    return NextResponse.json({ translations });
  } catch (error) {
    console.error("Translate route error:", error);
    return NextResponse.json(
      { error: "Translation failed" },
      { status: 502 }
    );
  }
}
