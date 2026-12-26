import { useEffect, useSyncExternalStore } from "react";
import rawInitial from "./generated/meta-initial.json";
import { hasLiveVisual } from "@/lib/preview-url";
import { bundledFullCatalog, fetchFullCompactCatalog, isBundledFull } from "@/data/load-catalog";
import type { CatalogStats, CompactCatalog, Item, PreviewKind } from "./types";

const PREVIEW_KINDS: PreviewKind[] = ["iframe", "react", "code", "none"];

function unpackCatalog(compact: CompactCatalog, previous?: Map<string, Item>): Item[] {
  const { profiles, cats, stages, rows } = compact;
  const out = new Array<Item>(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const existing = previous?.get(r[0]);
    if (existing) {
      out[i] = existing;
      continue;
    }
    const p = profiles[r[3]];
    const flags = r[6];
    const stageIdx = r[13];
    const stageSource = stageIdx >= 0 ? stages[stageIdx] : "";
    const id = r[0];
    const sourceId = p[0];
    const prefix = `${sourceId}-`;
    const stageSlug = stageSource && id.startsWith(prefix) ? id.slice(prefix.length) : stageSource ? id : undefined;
    out[i] = {
      id,
      name: r[1],
      nameZh: r[2],
      sourceId,
      sourceName: p[1],
      sourceUrl: p[2],
      originalUrl: p[2],
      author: p[3],
      repo: p[4],
      license: p[5],
      licenseUrl: p[6],
      copyright: p[7],
      category: cats[r[4]],
      description: r[5],
      descriptionEn: r[14],
      kind: flags & 1 ? "link" : "code",
      hasPrompt: Boolean(flags & 2),
      heavy: Boolean(flags & 4),
      preview: PREVIEW_KINDS[r[7]] ?? "code",
      iframeSrc: r[8],
      reactPreview: r[9],
      iframeHeight: r[10],
      tags: r[11] ? r[11].split("|") : [],
      fileCount: r[12],
      install: "",
      notice: "",
      stagePage: stageSource ? `${stageSource}-stage.html` : undefined,
      stageSlug,
    };
  }
  return out;
}

const initialCompact = (isBundledFull && bundledFullCatalog ? bundledFullCatalog : (rawInitial as unknown as CompactCatalog));

const initialItems = unpackCatalog(initialCompact);
export const catalogStats: CatalogStats = isBundledFull
  ? { ...initialCompact.stats, liveCount: initialItems.filter(hasLiveVisual).length }
  : initialCompact.stats;
export const sourceOptions = catalogStats.sourceOptions;
export const licenseOptions = catalogStats.licenseOptions;

export const categories = [
  "按钮",
  "卡片",
  "背景/Shader",
  "文字动效",
  "滚动动效",
  "加载动画",
  "AI 界面组件",
  "语音/光球",
  "导航",
  "表单",
  "游戏 UI",
  "提示词",
  "着色器/WebGPU",
  "数据图表",
] as const;

let snapshot = { items: initialItems, loaded: isBundledFull, failed: false };
let itemMap = new Map(snapshot.items.map((it) => [it.id, it]));
let loadingPromise: Promise<Item[]> | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function getSnapshot() {
  return snapshot;
}

/** Deduplicate concurrent home, palette and deep-link requests, including StrictMode mounts. */
export function ensureFullCatalog(): Promise<Item[]> {
  if (snapshot.loaded) return Promise.resolve(snapshot.items);
  if (loadingPromise) return loadingPromise;
  if (snapshot.failed) {
    snapshot = { ...snapshot, failed: false };
    listeners.forEach((fn) => fn());
  }
  loadingPromise = fetchFullCompactCatalog().then((compact) => {
    if (!compact?.rows.length) throw new Error("Empty catalog");
    // Keep first-page identities stable so hydration doesn't re-render or restart demos.
    const items = unpackCatalog(compact, itemMap);
    itemMap = new Map(items.map((it) => [it.id, it]));
    snapshot = { items, loaded: true, failed: false };
  }).catch(() => {
    snapshot = { ...snapshot, failed: true };
  }).then(() => {
    loadingPromise = null;
    listeners.forEach((fn) => fn());
    return snapshot.items;
  });
  return loadingPromise;
}

export function getCatalogItems() {
  return snapshot.items;
}

export function isFullCatalogLoaded() {
  return snapshot.loaded;
}

export function itemById(id: string) {
  return itemMap.get(id);
}

export function useCatalog() {
  const state = useSyncExternalStore(subscribe, getSnapshot);
  useEffect(() => { void ensureFullCatalog(); }, []);
  return state;
}

export function useItem(id: string | undefined) {
  const { loaded, failed } = useCatalog();
  const item = id ? itemMap.get(id) : undefined;
  return { item, loaded, failed, loading: Boolean(id && !item && !loaded && !failed) };
}

/** Related items from the same source or category (fast O(n) slice, max 6). */
export function getRelatedItems(target: Item, limit = 6): Item[] {
  const currentItems = snapshot.items;
  const sameSource: Item[] = [];
  const sameCat: Item[] = [];
  for (let i = 0; i < currentItems.length; i++) {
    const it = currentItems[i];
    if (it.id === target.id) continue;
    if (it.sourceId === target.sourceId && sameSource.length < limit) {
      sameSource.push(it);
    } else if (it.category === target.category && sameCat.length < limit) {
      sameCat.push(it);
    }
    if (sameSource.length >= limit && sameCat.length >= limit) break;
  }
  const combined = [...sameSource.slice(0, 3), ...sameCat];
  const seen = new Set<string>();
  const out: Item[] = [];
  for (const it of combined) {
    if (!seen.has(it.id)) {
      seen.add(it.id);
      out.push(it);
      if (out.length >= limit) break;
    }
  }
  return out;
}
