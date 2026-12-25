import { useEffect, useState } from "react";
import rawInitial from "./generated/meta-initial.json";
import rawSources from "./sources.json";
import { bundledFullCatalog, fetchFullCompactCatalog, isBundledFull } from "./load-catalog";
import type { CatalogStats, CompactCatalog, Item, PreviewKind, SourceRecord } from "./types";

const PREVIEW_KINDS: PreviewKind[] = ["iframe", "react", "code", "none"];

function unpackCatalog(compact: CompactCatalog): Item[] {
  const { profiles, cats, stages, rows } = compact;
  const out = new Array<Item>(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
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

export const sources = rawSources as SourceRecord[];
export const catalogStats: CatalogStats = initialCompact.stats;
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

let currentItems: Item[] = unpackCatalog(initialCompact);
let itemMap = new Map<string, Item>(currentItems.map((it) => [it.id, it]));
let fullLoaded = isBundledFull;
let loadingPromise: Promise<Item[]> | null = null;
const listeners = new Set<() => void>();

function notify() {
  for (const fn of listeners) fn();
}

/** Hydrate the full 2,196-item catalog asynchronously on HTTP; instant no-op in file:// mode. */
export function ensureFullCatalog(): Promise<Item[]> {
  if (fullLoaded) return Promise.resolve(currentItems);
  if (loadingPromise) return loadingPromise;
  loadingPromise = fetchFullCompactCatalog().then((compact) => {
    if (compact) {
      currentItems = unpackCatalog(compact);
      itemMap = new Map(currentItems.map((it) => [it.id, it]));
      fullLoaded = true;
      notify();
    }
    return currentItems;
  });
  return loadingPromise;
}

export function getCatalogItems(): Item[] {
  return currentItems;
}

export function isFullCatalogLoaded(): boolean {
  return fullLoaded;
}

export function itemById(id: string): Item | undefined {
  return itemMap.get(id);
}

/** React hook that returns the current catalog and seamlessly upgrades to the full list in the background. */
export function useCatalog(): { items: Item[]; loaded: boolean } {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (fullLoaded) return;
    const onChange = () => setTick((t) => t + 1);
    listeners.add(onChange);
    // Start background hydration immediately on idle/microtask
    void ensureFullCatalog();
    return () => {
      listeners.delete(onChange);
    };
  }, []);
  return { items: currentItems, loaded: fullLoaded };
}

/** Resolve an item by ID, hydrating full catalog on demand if deep-linked. */
export function useItem(id: string | undefined): { item: Item | undefined; loading: boolean } {
  const { loaded } = useCatalog();
  const item = id ? itemMap.get(id) : undefined;
  return { item, loading: Boolean(id && !item && !loaded) };
}

/** Related items from the same source or category (fast O(n) slice, max 6). */
export function getRelatedItems(target: Item, limit = 6): Item[] {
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

// Backwards-compatible exports
export const items = currentItems;
export const listedItems = currentItems;
