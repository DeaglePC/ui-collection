import type { CompactCatalog } from "./types";

let fullPromise: Promise<CompactCatalog | null> | null = null;

/** HTTP mode: lazily fetch the compact full catalog without blocking initial paint. */
export function fetchFullCompactCatalog(): Promise<CompactCatalog | null> {
  if (fullPromise) return fullPromise;
  fullPromise = fetch("./catalog.json")
    .then((res) => (res.ok ? (res.json() as Promise<CompactCatalog>) : null))
    .catch(() => null);
  return fullPromise;
}

export const isBundledFull = false;
export const bundledFullCatalog: CompactCatalog | null = null;
