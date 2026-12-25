import rawFull from "./generated/meta-compact.json";
import type { CompactCatalog } from "./types";

const full = rawFull as unknown as CompactCatalog;

/** file:// mode: full compact catalog is bundled inline so no fetch() is needed offline. */
export function fetchFullCompactCatalog(): Promise<CompactCatalog | null> {
  return Promise.resolve(full);
}

export const isBundledFull = true;
export const bundledFullCatalog: CompactCatalog | null = full;
