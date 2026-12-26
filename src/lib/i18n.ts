import { useEffect, useState } from "react";
import type { Item } from "@/data/types";

export type Lang = "zh" | "en";

const STORAGE_KEY = "yuanji-lang";
const listeners = new Set<(lang: Lang) => void>();

export function detectSystemLang(): Lang {
  if (typeof navigator === "undefined") return "zh";
  const list = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  for (const tag of list) {
    const low = String(tag).toLowerCase();
    if (low.startsWith("zh")) return "zh";
    if (low.startsWith("en")) return "en";
  }
  return "en";
}

function readInitialLang(): Lang {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.lang;
    if (attr === "zh" || attr === "en") return attr;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {}
  return detectSystemLang();
}

let currentLang: Lang = readInitialLang();

function syncDocument(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = lang === "zh" ? "源集 · 开源 UI 美学档案馆" : "Yuanji · Open-Source UI Archive";
}

syncDocument(currentLang);

export function getLang(): Lang {
  return currentLang;
}

export function setLang(next: Lang) {
  if (next === currentLang) return;
  currentLang = next;
  syncDocument(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
  for (const fn of listeners) fn(next);
}

export function useLang(): [Lang, (next: Lang) => void] {
  const [lang, setLocal] = useState<Lang>(currentLang);
  useEffect(() => {
    setLocal(currentLang);
    listeners.add(setLocal);
    // Also listen to OS/browser languagechange when user hasn't explicitly overridden
    const onSysChange = () => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          const detected = detectSystemLang();
          if (detected !== currentLang) {
            currentLang = detected;
            syncDocument(detected);
            for (const fn of listeners) fn(detected);
          }
        }
      } catch {}
    };
    window.addEventListener("languagechange", onSysChange);
    return () => {
      listeners.delete(setLocal);
      window.removeEventListener("languagechange", onSysChange);
    };
  }, []);
  return [lang, setLang];
}

export const CATEGORY_EN: Record<string, string> = {
  "按钮": "Buttons",
  "卡片": "Cards",
  "背景/Shader": "Backgrounds",
  "文字动效": "Typography",
  "滚动动效": "Scroll Motion",
  "加载动画": "Loaders",
  "AI 界面组件": "AI Interfaces",
  "语音/光球": "Voice & Orbs",
  "导航": "Navigation",
  "表单": "Forms",
  "游戏 UI": "Game UI",
  "提示词": "Prompts",
  "着色器/WebGPU": "WebGPU Shaders",
  "数据图表": "Data Viz",
};

export function categoryLabel(cat: string, lang: Lang): string {
  return lang === "en" ? CATEGORY_EN[cat] ?? cat : cat;
}

export function licenseLabel(lic: string, lang: Lang): string {
  if (lang === "zh") return lic;
  if (lic === "未确认可再分发") return "Link Only";
  if (lic.startsWith("MIT")) {
    const short = lic.split("（")[0];
    return short;
  }
  if (lic.includes("专有条款")) return "Proprietary (Link)";
  return lic;
}

export function licenseFullLabel(lic: string, lang: Lang): string {
  if (lang === "zh") return lic;
  if (lic === "未确认可再分发") return "Unverified redistribution (Link only)";
  if (lic.startsWith("MIT（")) return "MIT (Free open-source subset)";
  if (lic.includes("专有条款")) return "Proprietary terms (Link only)";
  return lic;
}

const HAS_CJK = /[\u4e00-\u9fff]/;

export function itemTitle(item: Item, lang: Lang): { primary: string; secondary: string } {
  if (lang === "en") {
    const primary = item.name || item.nameZh;
    return { primary, secondary: "" };
  }
  const primary = item.nameZh || item.name;
  const secondary = item.name && item.name !== primary ? item.name : "";
  return { primary, secondary };
}

const SOURCE_EN_DESC: Record<string, (item: Item, catEn: string) => string> = {
  shaders: (i) => `${i.name} shader from the MIT Shaders package with real-time GPU preview and copyable WebGPU/React code.`,
  lucian: (i, c) => `Interactive MIT ${c} element "${i.name}" from Lucian UX/UI Prompt with standalone live preview and source.`,
  radiant: (i) => `Real-time interactive WebGL shader "${i.name}" by ${i.author || "Radiant"} under MIT license.`,
  foundry44: (i, c) => `Zero-dependency MIT ${c} micro-interaction "${i.name}" from Foundry44 with standalone vanilla JS & React usage.`,
  affect: (i, c) => `MIT ${c} component "${i.name}" from affectUI, including clean variant source files (free open-source tier).`,
  eased: (i, c) => `Spring-eased MIT ${c} primitive "${i.name}" from Eased UI with critically damped motion tokens.`,
  keyframery: (i, c) => `Pure-CSS motion ${c} component "${i.name}" from Keyframery with adjustable speed tokens.`,
  asciicn: (i, c) => `ASCII / matrix ${c} component "${i.name}" from asciicn powered by its lightweight character canvas engine.`,
  republic: (i, c) => `Editorial interactive ${c} block "${i.name}" from Republic UI under MIT license.`,
  mekai: (i, c) => `Game-grade interactive ${c} component "${i.name}" from Mekai UI built with React and Motion.`,
  crucible: (i, c) => `Tactile motion ${c} component "${i.name}" from Crucible's free MIT registry.`,
  voiceorbs: (i) => `Animated AI voice-state orb "${i.name}" from VoiceOrbs supporting idle, listening, thinking, and speaking states.`,
  thinkingorbs: (i) => `SVG AI agent state orb "${i.name}" from Thinking Orbs with multi-state variants and currentColor styling.`,
  dots: (i) => `Particle swarm motion component "${i.name}" from the open-source dots-swarm MIT core.`,
  libraries: (i, c) => `Standalone MIT npm ${c} package "${i.name}" from Libraries.dev with live interactive preview.`,
  cuekit: (i, c) => `Design-engineered ${c} foundation "${i.name}" from Cue Kit with copyable source and motion prompts.`,
  ndekoui: (i, c) => `AI-native ${c} component "${i.name}" from ndekoui built with React and Motion.`,
  liquidglass: (i, c) => `WebGL2 refractive liquid-glass ${c} component "${i.name}" from Liquid Glass UI under MIT license.`,
  spimi: (i, c) => `Interactive ${c} component "${i.name}" from SPIMI UI with live canvas/motion demo under MIT license.`,
  shadercn: (i) => `WebGPU shader orb "${i.name}" from shadercn (vgpu + TypeGPU runtime, shader ported from @XorDev with permission).`,
};

export function itemDescription(item: Item, lang: Lang): string {
  if (lang === "zh") return item.description;
  const raw = (item.description || "").trim();

  // Extract genuine upstream English copy after Chinese wrapper prefix (e.g. Peel, Arc, CYBR, Furin, ns-ui)
  const afterWrapper = raw.match(/」[。.]\s*([A-Za-z][\s\S]+)$/);
  if (afterWrapper) {
    const cleaned = afterWrapper[1]
      .replace(/\s*Pro\s*未收录[。.]?/g, "")
      .replace(/\s*仅链接[。.]?/g, "")
      .trim();
    if (cleaned.length >= 12 && !HAS_CJK.test(cleaned)) {
      return cleaned;
    }
  }

  // Already pure English
  if (raw && !HAS_CJK.test(raw)) return raw;

  if (item.kind === "link") {
    return `External reference from ${item.sourceName}. Indexed for discovery only; source code is not mirrored due to non-standard license terms.`;
  }

  const catEn = categoryLabel(item.category, "en").toLowerCase();
  const builder = SOURCE_EN_DESC[item.sourceId];
  if (builder) return builder(item, catEn);

  return `Open-source ${catEn} component "${item.name}" from ${item.sourceName} (${licenseLabel(item.license, "en")}).`;
}

export function filterDisplayTags(tags: string[], lang: Lang): string[] {
  if (lang === "zh") return tags;
  const out = tags.filter((tag) => !HAS_CJK.test(tag));
  return out.length ? out : [];
}

export function itemNoticeText(notice: string, lang: Lang): string {
  if (!notice) return "";
  if (lang === "zh" || !HAS_CJK.test(notice)) return notice;
  return "";
}

export const MESSAGES = {
  zh: {
    brand: "源集",
    brandArchive: "开源 UI 美学档案馆",
    headerSub: (n: number) => `开源 UI 美学档案 · ${n} 件藏品`,
    quickSearch: "快速检索",
    navGallery: "画廊",
    navLicenses: "来源与协议",
    switchLangTip: "切换语言（默认跟随系统）",

    heroEyebrow: "Open Source · Curated Archive",
    heroDesc:
      "收录全球精选 MIT 开源交互组件、动效引擎与 GPU 着色器。每一件藏品皆可实时交互预览、一键复制源码，并完整保留原作者与许可溯源。",
    statLive: "实时预览",
    statCode: "开源可复制",
    statSources: "独立设计源",
    featuredTitle: "精选实时展台",
    viewSource: "查看源码 →",

    searchPlaceholder: "筛选组件、动效、来源…",
    clearSearch: "清空搜索",
    all: "全部",
    sources: "来源",
    allSources: "全部来源",
    filterSourcesPlaceholder: "过滤 31 个开源设计源…",
    liveOnly: "可预览",
    liveOnlyTip: "只看支持实时预览的组件",
    allLicenses: "全部许可",
    densityCompact: "切换为 3 列紧凑画廊",
    densityWide: "切换为 2 列宽屏画廊",

    itemsCount: (n: number) => `${n.toLocaleString()} 件藏品`,
    showingCount: (n: number) => `当前展示 ${n}`,
    filterSourcePrefix: "来源",
    filterLicensePrefix: "许可",
    resetAll: "重置全部",
    gridHint: "悬停卡片可「快览」交互 · 点击进入 Studio 查看完整源码",
    emptyTitle: "没有符合条件的组件",
    emptySub: "试试放宽筛选条件，或按 ⌘K 全局模糊检索。",
    restoreAll: "恢复全部藏品",
    loadMore: "加载更多",
    remaining: (n: number) => `剩余 ${n.toLocaleString()}`,

    peek: "快览",
    peekTitle: "在浮层中快速交互预览",
    linkOnly: "仅链接",
    linkOnlyLong: "仅链接 · 未确认可再分发",
    linkOnlyHint: "保留原站索引与来源说明，不复制源码",
    filesCount: (n: number) => `${n} 文件`,
    codePromptBadge: "源码 · 提示词",
    codeOnlyBadge: "仅源码",

    palettePlaceholder: "搜索 2,303 个组件、动效、着色器、设计源…",
    paletteQuick: "直达分类与精选源",
    paletteEmpty: (q: string) => `没有匹配「${q}」的组件`,
    paletteHint: "↑↓ 选择 · Enter 打开详情",
    paletteCount: (n: number) => `${n} 条推荐`,

    replay: "重播",
    replayFull: "↻ 重播",
    copyCode: "复制代码",
    copyAllCode: "复制全部源码",
    copyPrompt: "复制提示词",
    copyCmd: "复制命令",
    copied: "已复制",
    detailAndSource: "详情与源码 →",
    openOriginal: "打开原站 ↗",
    openStandalone: "新窗口 ↗",
    liveStageBadge: "实时交互舞台",
    loadingItem: "正在载入藏品详情…",
    notFoundItem: "没有找到这条藏品记录。",
    backGallery: "回到画廊",
    loadingGallery: "载入画廊…",

    vpDesktop: "桌面",
    vpTablet: "平板",
    vpMobile: "移动",
    bgDark: "深幕",
    bgGrid: "网格",
    bgLight: "浅底",

    installCmd: "安装命令",
    aiPrompt: "AI 提示词",
    readingPrompt: "正在读取提示词…",
    fullSource: (n: number) => `完整源码 (${n} 文件)`,
    readingSource: "正在读取源码…",
    tagsTitle: "标签索引",
    relatedTitle: "相关藏品",
    browseAllFrom: (name: string) => `浏览全部 ${name} →`,
    linesCount: (n: number) => `${n} 行`,

    provenanceTitle: "来源与协议",
    sameSource: "同源藏品 →",
    author: "作者",
    license: "许可",
    copyright: "版权",
    originalPage: "原页",
    repo: "仓库",
    site: "站点",
    included: "收录",
    excluded: "未收",
    basis: "依据",
    linkOnlyNotice: "仅链接，未确认可再分发。本站没有复制它的源码、提示词或截图。",

    licensesIntro:
      "每一条收录都核对过开源许可：仅在存在明确开源许可（MIT 等）时复制源码，并完整保留原作者版权声明。许可不清楚或条款禁止再分发的项目只保留外链，标记为「仅链接，未确认可再分发」。付费和 Pro 内容均未收录。",
    licensesArchiveNotePre: "完整第三方声明归档于仓库的",
    licensesArchiveNoteMid: "与",
    licensesArchiveNotePost: "目录。",
    sourceCountCode: (n: number) => `${n} 源码`,
    sourceCountLink: (n: number) => `${n} 仅链接`,
    browseSourceItems: "浏览该来源藏品 →",

    footerLead: "只收录许可明确的开源或可再分发部分，付费内容未收入。",
    footerRight: "第三方代码版权归原作者",
  },
  en: {
    brand: "Yuanji",
    brandArchive: "Open-Source UI Archive",
    headerSub: (n: number) => `Open-Source UI Archive · ${n.toLocaleString()} exhibits`,
    quickSearch: "Quick Search",
    navGallery: "Gallery",
    navLicenses: "Sources & Licenses",
    switchLangTip: "Switch language (auto-follows system)",

    heroEyebrow: "Open Source · Curated Archive",
    heroDesc:
      "A curated collection of MIT-licensed interactive components, motion engines, and GPU shaders. Every exhibit is live-previewable, copy-ready, and attributed to its creator.",
    statLive: "Live Previews",
    statCode: "Open Source",
    statSources: "Curated Sources",
    featuredTitle: "Featured Showcase",
    viewSource: "View Source →",

    searchPlaceholder: "Filter components, motion, sources…",
    clearSearch: "Clear search",
    all: "All",
    sources: "Sources",
    allSources: "All Sources",
    filterSourcesPlaceholder: "Filter 31 open-source libraries…",
    liveOnly: "Live",
    liveOnlyTip: "Show only components with live previews",
    allLicenses: "All Licenses",
    densityCompact: "Switch to 3-column grid",
    densityWide: "Switch to 2-column gallery",

    itemsCount: (n: number) => `${n.toLocaleString()} exhibits`,
    showingCount: (n: number) => `Showing ${n}`,
    filterSourcePrefix: "Source",
    filterLicensePrefix: "License",
    resetAll: "Reset all",
    gridHint: "Hover any card for Quick Peek · Click to open Studio & full source",
    emptyTitle: "No matching components",
    emptySub: "Try relaxing your filters or press ⌘K for global fuzzy search.",
    restoreAll: "Show all exhibits",
    loadMore: "Load More",
    remaining: (n: number) => `${n.toLocaleString()} left`,

    peek: "Peek",
    peekTitle: "Interactive Quick Peek",
    linkOnly: "Link Only",
    linkOnlyLong: "Link Only · Unverified License",
    linkOnlyHint: "Indexed with attribution only; source is not mirrored",
    filesCount: (n: number) => `${n} ${n === 1 ? "file" : "files"}`,
    codePromptBadge: "Source · Prompt",
    codeOnlyBadge: "Source Only",

    palettePlaceholder: "Search 2,303 components, motion, shaders, sources…",
    paletteQuick: "Quick Jump",
    paletteEmpty: (q: string) => `No components matching "${q}"`,
    paletteHint: "↑↓ Navigate · Enter Open Studio",
    paletteCount: (n: number) => `${n} results`,

    replay: "Replay",
    replayFull: "↻ Replay",
    copyCode: "Copy",
    copyAllCode: "Copy All Code",
    copyPrompt: "Copy Prompt",
    copyCmd: "Copy Command",
    copied: "Copied",
    detailAndSource: "Open Studio →",
    openOriginal: "Original Site ↗",
    openStandalone: "Standalone ↗",
    liveStageBadge: "Live Interactive Stage",
    loadingItem: "Loading exhibit…",
    notFoundItem: "Exhibit not found.",
    backGallery: "Back to Gallery",
    loadingGallery: "Loading gallery…",

    vpDesktop: "Desktop",
    vpTablet: "Tablet",
    vpMobile: "Mobile",
    bgDark: "Dark",
    bgGrid: "Grid",
    bgLight: "Light",

    installCmd: "Installation",
    aiPrompt: "AI Prompt",
    readingPrompt: "Loading prompt…",
    fullSource: (n: number) => `Source Code (${n} ${n === 1 ? "file" : "files"})`,
    readingSource: "Loading source code…",
    tagsTitle: "Tags",
    relatedTitle: "Related Exhibits",
    browseAllFrom: (name: string) => `Browse all from ${name} →`,
    linesCount: (n: number) => `${n} lines`,

    provenanceTitle: "Provenance & License",
    sameSource: "More from source →",
    author: "Author",
    license: "License",
    copyright: "Copyright",
    originalPage: "Origin",
    repo: "Repo",
    site: "Site",
    included: "Included",
    excluded: "Excluded",
    basis: "Basis",
    linkOnlyNotice: "Link only — redistribution rights unverified. Source code, prompts, and screenshots are not mirrored.",

    licensesIntro:
      "Every exhibit is audited for license clarity: source code is mirrored only under explicit open-source licenses (such as MIT) with original copyright notices preserved. Libraries with unclear or non-redistributable terms are link-only. Paid/Pro items are excluded.",
    licensesArchiveNotePre: "Full third-party notices are archived in",
    licensesArchiveNoteMid: "and",
    licensesArchiveNotePost: "in this repository.",
    sourceCountCode: (n: number) => `${n} source`,
    sourceCountLink: (n: number) => `${n} link-only`,
    browseSourceItems: "Browse exhibits →",

    footerLead: "Curated open-source & redistributable UI only. No paid or Pro assets included.",
    footerRight: "Third-party code belongs to its respective authors",
  },
} as const;

export function useT() {
  const [lang, set] = useLang();
  return { lang, setLang: set, t: MESSAGES[lang] };
}
