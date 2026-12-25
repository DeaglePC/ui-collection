import type { Item } from "@/data/types";
import { CATEGORY_EN } from "./i18n";

interface SearchEntry {
  item: Item;
  nameZh: string;
  name: string;
  source: string;
  tags: string;
  desc: string;
  meta: string;
  all: string;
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
    const tags = it.tags.join(" ").toLowerCase();
    const desc = it.description.toLowerCase();
    const catEn = CATEGORY_EN[it.category] ?? "";
    const meta = `${it.category} ${catEn} ${it.author} ${it.license} ${it.id}`.toLowerCase();
    entries[i] = {
      item: it,
      nameZh,
      name,
      source,
      tags,
      desc,
      meta,
      all: `${nameZh} ${name} ${source} ${tags} ${desc} ${meta}`,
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

export function hasLiveVisual(item: Item): boolean {
  return item.preview === "iframe" || item.preview === "react" || Boolean(item.stagePage);
}

export function filterItems(
  list: Item[],
  q: string,
  category: string,
  source: string,
  license: string,
  previewMode: PreviewModeFilter = "",
): Item[] {
  const query = q.trim().toLowerCase();
  const hasFilters = Boolean(category || source || license || previewMode);

  if (!query) {
    if (!hasFilters) return list;
    const out: Item[] = [];
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (category && it.category !== category) continue;
      if (source && it.sourceId !== source) continue;
      if (license && it.license !== license) continue;
      if (previewMode === "live" && !hasLiveVisual(it)) continue;
      if (previewMode === "stage" && !it.stagePage) continue;
      if (previewMode === "code" && it.kind !== "code") continue;
      out.push(it);
    }
    return out;
  }

  const entries = getIndex(list);
  const tokens = query.split(/\s+/).filter(Boolean);
  const scored: Array<{ item: Item; score: number }> = [];

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    const it = e.item;
    if (category && it.category !== category) continue;
    if (source && it.sourceId !== source) continue;
    if (license && it.license !== license) continue;
    if (previewMode === "live" && !hasLiveVisual(it)) continue;
    if (previewMode === "stage" && !it.stagePage) continue;
    if (previewMode === "code" && it.kind !== "code") continue;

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

  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.item);
}
