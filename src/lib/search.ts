import type { Item } from "@/data/types";
import { CATEGORY_EN, categoryLabel, tagLabel } from "./i18n";
import { hasLiveVisual } from "./preview-url";
export { hasLiveVisual };

interface SearchEntry {
  nameZh: string;
  name: string;
  source: string;
  tags: string;
  desc: string;
  meta: string;
}

const indexCache = new WeakMap<Item[], SearchEntry[]>();

function getIndex(list: Item[]): SearchEntry[] {
  const hit = indexCache.get(list);
  if (hit) return hit;
  const entries = new Array<SearchEntry>(list.length);
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    const nameZh = it.nameZh.toLowerCase();
    const name = it.name.toLowerCase();
    const source = it.sourceName.toLowerCase();
    const tags = it.tags.map((t) => tagLabel(t, "en") === t ? t : `${t} ${tagLabel(t, "en")}`).join(" ").toLowerCase();
    const desc = (it.description + " " + (it.descriptionEn ?? "")).toLowerCase();
    const catEn = CATEGORY_EN[it.category] ?? "";
    const meta = `${it.category} ${categoryLabel(it.category, "zh")} ${catEn} ${it.author} ${it.license} ${it.id}`.toLowerCase();
    entries[i] = {
      nameZh,
      name,
      source,
      tags,
      desc,
      meta,
    };
  }
  indexCache.set(list, entries);
  return entries;
}

/** Tiny subsequence check for fuzzy fallback (e.g. "glbtn" -> "glass button"). */
function isSubsequence(needle: string, haystack: string): boolean {
  if (needle.length < 2) return false;
  let j = 0;
  for (let i = 0; i < haystack.length && j < needle.length; i++) {
    if (haystack.charCodeAt(i) === needle.charCodeAt(j)) j++;
  }
  return j === needle.length;
}

export type PreviewModeFilter = "" | "live" | "stage" | "code";

// UI callers treat each catalog snapshot and its results as immutable. Keep the
// last few searches for backspacing, filter toggles, and the command palette.
// A new (fully loaded) snapshot cannot reuse partial results from the first page.
const recent = new WeakMap<Item[], Map<string, Item[]>>();
const MAX_RESULTS = 48;

export function filterItems(
  list: Item[],
  q: string,
  category: string,
  source: string,
  license: string,
  previewMode: PreviewModeFilter = "",
): Item[] {
  const query = q.trim().toLowerCase().replace(/\s+/g, " ");
  if (!query && !category && !source && !license && !previewMode) return list;
  let cache = recent.get(list);
  if (!cache) recent.set(list, cache = new Map());
  const key = JSON.stringify([query, category, source, license, previewMode]);
  const cached = cache.get(key);
  if (cached) return cached;

  const results = search(list, query, category, source, license, previewMode);
  if (cache.size >= MAX_RESULTS) cache.delete(cache.keys().next().value!);
  cache.set(key, results);
  return results;
}

function search(
  list: Item[],
  query: string,
  category: string,
  source: string,
  license: string,
  previewMode: PreviewModeFilter,
): Item[] {
  const out: Item[] = [];
  const entries = query ? getIndex(list) : null;
  const tokens = query.split(" ");
  const scored: Array<{ item: Item; score: number }> = [];

  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    if (category && it.category !== category) continue;
    if (source && it.sourceId !== source) continue;
    if (license && it.license !== license) continue;
    if (previewMode === "live" && !hasLiveVisual(it)) continue;
    if (previewMode === "stage" && !it.stagePage) continue;
    if (previewMode === "code" && it.kind !== "code") continue;

    if (!entries) {
      out.push(it);
      continue;
    }
    const e = entries[i];
    let score = 0;
    let matchedAll = true;

    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      let tokScore = 0;
      if (e.nameZh === tok || e.name === tok) tokScore = 120;
      else if (e.nameZh.startsWith(tok) || e.name.startsWith(tok)) tokScore = 85;
      else if (e.nameZh.includes(tok) || e.name.includes(tok)) tokScore = 60;
      else if (e.source.includes(tok)) tokScore = 44;
      else if (e.tags.includes(tok)) tokScore = 36;
      else if (e.desc.includes(tok)) tokScore = 24;
      else if (e.meta.includes(tok)) tokScore = 14;
      else if (isSubsequence(tok, e.name) || isSubsequence(tok, e.nameZh)) tokScore = 8;

      if (tokScore === 0) {
        matchedAll = false;
        break;
      }
      score += tokScore;
    }

    if (matchedAll) {
      // Slight tie-breaker boost for items with live previews
      if (it.preview === "iframe" || it.preview === "react") score += 4;
      else if (it.stagePage) score += 2;
      scored.push({ item: it, score });
    }
  }

  if (!entries) return out;
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.item);
}
