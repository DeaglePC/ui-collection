import { useSyncExternalStore } from "react";
import englishTags from "@/data/tags.en.json";
import type { Item } from "@/data/types";

export type Lang = "zh" | "en";

const STORAGE_KEY = "yuanji-lang";
const listeners = new Set<() => void>();

export function detectSystemLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  const primary = navigator.languages?.[0] || navigator.language || "en";
  return /^zh(-|$)/i.test(primary) ? "zh" : "en";
}

function readInitialLang(): Lang {
  if (typeof window === "undefined") return detectSystemLang();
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
  document.title = lang === "zh" ? "源集 · 开源 UI 组件库" : "Yuanji · Open-source UI library";
  const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (description) description.content = lang === "zh"
    ? "探索开源 UI 组件、交互动效与着色器，实时预览，查看许可并复制源码。"
    : "Explore open-source components, motion and shaders. Try live demos, check licenses and copy source files.";
}

syncDocument(currentLang);

export function getLang(): Lang {
  return currentLang;
}

export function setLang(next: Lang) {
  if (next === currentLang) return;
  currentLang = next;
  syncDocument(next);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }
  for (const fn of listeners) fn();
}

function onSystemLanguageChange() {
  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
  } catch { /* Private browsing can block storage. */ }
  const lang = detectSystemLang();
  if (lang !== currentLang) {
    currentLang = lang;
    syncDocument(lang);
    listeners.forEach((fn) => fn());
  }
}

function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener("languagechange", onSystemLanguageChange);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("languagechange", onSystemLanguageChange);
  };
}

export function useLang(): [Lang, typeof setLang] {
  return [useSyncExternalStore(subscribe, getLang, getLang), setLang];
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

const CATEGORY_ZH: Record<string, string> = {
  "背景/Shader": "动态背景", "语音/光球": "语音光球", "着色器/WebGPU": "WebGPU 着色器",
};

export function categoryLabel(cat: string, lang: Lang): string {
  return (lang === "en" ? CATEGORY_EN : CATEGORY_ZH)[cat] ?? cat;
}

export function licenseLabel(lic: string, lang: Lang): string {
  if (lang === "zh") return lic;
  if (lic.startsWith("未确认可再分发")) return "Link Only";
  if (lic.startsWith("MIT")) {
    const short = lic.split("（")[0];
    return short;
  }
  if (lic.includes("专有条款")) return "Proprietary (Link)";
  return lic;
}

const licenseDetails: Record<string, string> = {
  "MIT（仅 9 个免费组件）": "MIT (9 free components only)",
  "MIT（53 个免费组件）": "MIT (53 free components)",
  "MIT（库代码）": "MIT (library code)",
  "MIT（114 个免费组件）": "MIT (114 free components)",
  "MIT（143 个免费组件）": "MIT (143 free components)",
  "MIT（43 个免费社区组件）": "MIT (43 free community components)",
  "MIT（免费核心 dots-swarm）": "MIT (free dots-swarm core)",
  "MIT（仅免费项）": "MIT (free items only)",
  "专有条款（免费可用，非标准开源许可）": "Proprietary terms (free use, nonstandard license)",
  "专有条款（免费可复制，无标准开源许可）": "Proprietary terms (free to copy, no standard open-source license)",
  "专有条款；免费项「看，不要发布」": "Proprietary terms (free items for viewing only)",
  "专有条款（个人和客户站点可用，禁止再分发模板/提示词）":
    "Proprietary terms (personal and client sites only, no redistribution of templates or prompts)",
  "未确认可再分发": "Redistribution unverified (link only)",
  "未确认可再分发（GitHub NOASSERTION；许可页对部分组件使用 Commons Clause）":
    "Redistribution unverified (GitHub NOASSERTION, Commons Clause for some components)",
};

export function licenseFullLabel(lic: string, lang: Lang): string {
  return lang === "en" ? licenseDetails[lic] ?? lic : lic;
}

export function sourceRepository(repo: string, lang: Lang) {
  const [href, suffix = ""] = repo.split("（");
  const note = suffix.replace(/）$/, "");
  if (lang === "en" && note === "MCP，PolyForm Noncommercial，不是组件本身") {
    return { href, note: "PolyForm Noncommercial applies to the MCP server. Component code is separate." };
  }
  return { href, note };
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

export function itemDescription(item: Item, lang: Lang): string {
  if (lang === "zh") return item.description;
  if (item.descriptionEn) return item.descriptionEn;
  if (item.kind === "link") return "Visit the original site for this design and its usage terms.";
  return "Source files from " + item.sourceName + ".";
}

const tagNames = new Map(Object.entries(englishTags));

export function tagLabel(tag: string, lang: Lang) {
  return lang === "en" ? tagNames.get(tag) ?? tag : tag;
}

export function filterDisplayTags(tags: string[], lang: Lang): string[] {
  if (lang === "zh") return tags;
  return Array.from(new Set(tags.map((tag) => tagLabel(tag, lang))));
}

export function itemNoticeText(notice: string, lang: Lang): string {
  if (!notice) return "";
  if (lang === "zh" || !HAS_CJK.test(notice)) return notice;
  return "";
}

export function authorName(author: string, lang: Lang) {
  if (lang === "zh") return author.replace(" (shaders ported from @XorDev with permission)", "（着色器获 @XorDev 授权移植）");
  return author.replace("（部分改编自 ibelick / prompt-kit）", " (adapted in part from ibelick / prompt-kit)")
    .replace("（33 个光球着色器基于 @XorDev 原作并获作者授权移植）", " (33 orb shaders ported with permission from @XorDev)")
    .replace("（LICENCE 同时保留 ibelick 的版权声明）", " (including copyright by ibelick)")
    .replace("（LICENSE 同时保留 Shadcn Labs / startercn）", " (including copyright by Shadcn Labs / startercn)");
}

export const MESSAGES = {
  zh: {
    peekMissing: "暂无预览",
    loadingPreview: "正在载入预览…",
    previewError: "预览加载失败",
    copyError: "复制失败，请重试",
    localExample: "中文示例源码",
    originalFile: "上游原始文件",
    showOriginal: "查看原始文件",
    showExample: "查看中文示例",
    loadFailed: "无法载入完整目录，仍可浏览已加载的组件。",
    payloadFailed: "文件未能加载，请重试。",
    retry: "重试",
    close: "关闭",
    navigation: "主导航",
    themeToggle: "切换浅色或深色主题",
    lightTheme: "浅色",
    darkTheme: "深色",
    filterLabel: "筛选",
    categories: "分类",
    moreCategories: "更多",
    moreActions: "更多操作",
    previous: "上一个演示",
    next: "下一个演示",
    openPicks: "精选预览",
    galleryView: "画廊布局",
    gallerySize: "组件",
    filterMode: "内容",
    codeFilter: "带源码",
    stageFilter: "交互舞台",
    onlineStageHint: "可查看源码，实时预览需通过 HTTP 打开",
    filterEmpty: "未找到该来源",
    previewInfo: "使用方法",
    filtersHeading: "筛选组件",
    startSearching: "聚焦搜索框",
    goToGallery: "浏览组件",
    backToTop: "回到顶部",
    previewMode: "预览",
    viewCode: "源码",
    brand: "源集",
    brandArchive: "开源 UI 组件库",
    headerSub: (n: number) => `开源 UI 美学档案 · ${n} 个组件`,
    quickSearch: "快速搜索",
    navGallery: "组件画廊",
    navLicenses: "来源与许可",
    switchLangTip: "切换语言至英文",

    heroEyebrow: "开源精选",
    heroDesc: "探索交互组件、动效与着色器。实时预览，复制即用。",
    statLive: "实时预览",
    statCode: "可复制源码",
    statSources: "组件来源",
    featuredTitle: "精选演示",
    viewSource: "查看源码",

    searchPlaceholder: "搜索组件或来源",
    clearSearch: "清空搜索",
    all: "全部",
    sources: "来源",
    allSources: "全部来源",
    filterSourcesPlaceholder: "搜索来源…",
    liveOnly: "可预览",
    liveOnlyTip: "只看支持实时预览的组件",
    allLicenses: "全部许可",
    densityCompact: "切换为 3 列紧凑画廊",
    densityWide: "切换为 2 列宽屏画廊",

    itemsCount: (n: number) => `${n.toLocaleString("zh-CN")} 个组件`,
    showingCount: (n: number) => `已载入 ${n}`,
    filterSourcePrefix: "来源",
    filterLicensePrefix: "许可",
    resetAll: "清除筛选",
    gridHint: "点击查看详情和源码",
    emptyTitle: "没有符合条件的组件",
    emptySub: "试试其他关键词，或移除部分筛选条件。",
    restoreAll: "恢复全部藏品",
    loadMore: "加载更多",
    remaining: (n: number) => `剩余 ${n.toLocaleString("zh-CN")}`,

    peek: "快览",
    peekTitle: "打开交互预览",
    linkOnly: "仅链接",
    linkOnlyLong: "仅链接 · 未确认可再分发",
    linkOnlyHint: "保留原站索引与来源说明，不复制源码",
    filesCount: (n: number) => `${n} 个文件`,
    codePromptBadge: "源码 · 提示词",
    codeOnlyBadge: "仅源码",

    palettePlaceholder: "搜索名称、标签或来源",
    paletteQuick: "直达分类与精选源",
    paletteEmpty: (q: string) => `没有匹配「${q}」的组件`,
    paletteHint: "↑↓ 选择 · 回车打开",
    paletteCount: (n: number) => `${n} 条推荐`,

    replay: "重播",
    replayFull: "↻ 重播",
    copyCode: "复制代码",
    copyAllCode: "复制全部源码",
    copyPrompt: "复制提示词",
    copyCmd: "复制命令",
    copied: "已复制",
    detailAndSource: "查看详情",
    openOriginal: "访问原站 ↗",
    openStandalone: "新窗口打开 ↗",
    liveStageBadge: "实时预览",
    loadingItem: "正在载入藏品详情…",
    notFoundItem: "没有找到这条藏品记录。",
    backGallery: "返回画廊",
    loadingGallery: "正在加载组件库…",

    vpDesktop: "桌面",
    vpTablet: "平板",
    vpMobile: "移动",
    bgDark: "深底",
    bgGrid: "网格",
    bgLight: "浅底",

    installCmd: "安装命令",
    aiPrompt: "AI 提示词",
    readingPrompt: "正在读取提示词…",
    fullSource: (n: number) => `完整源码 (${n} 文件)`,
    readingSource: "正在读取源码…",
    tagsTitle: "标签索引",
    relatedTitle: "相关推荐",
    browseAllFrom: (name: string) => `浏览全部 ${name} →`,
    linesCount: (n: number) => `${n} 行`,

    provenanceTitle: "来源与许可",
    sameSource: "同源组件 →",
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

    footerLead: "开源组件与动效归档",
    footerRight: "第三方代码版权归原作者所有",
  },
  en: {
    peekMissing: "Preview unavailable",
    loadingPreview: "Loading preview…",
    previewError: "Could not load the preview",
    copyError: "Copy failed",
    localExample: "English example",
    originalFile: "Original source",
    showOriginal: "View original source",
    showExample: "View English example",
    loadFailed: "Could not load the full library. Available components are shown below.",
    payloadFailed: "Could not load the files. Please try again.",
    retry: "Retry",
    close: "Close",
    navigation: "Main navigation",
    themeToggle: "Toggle light or dark theme",
    lightTheme: "Light",
    darkTheme: "Dark",
    filterLabel: "Filters",
    categories: "Categories",
    moreCategories: "More",
    moreActions: "More actions",
    previous: "Previous demo",
    next: "Next demo",
    openPicks: "Featured demos",
    galleryView: "Gallery layout",
    gallerySize: "Components",
    filterMode: "Content",
    codeFilter: "With source",
    stageFilter: "Stage demos",
    onlineStageHint: "Source available. Open via HTTP for a live preview.",
    filterEmpty: "No matching sources",
    previewInfo: "How to use",
    filtersHeading: "Filter components",
    startSearching: "Focus search",
    goToGallery: "Browse components",
    backToTop: "Back to top",
    previewMode: "Preview",
    viewCode: "Code",
    brand: "Yuanji",
    brandArchive: "Open-source UI library",
    headerSub: (n: number) => `Open-Source UI Archive · ${n.toLocaleString()} components`,
    quickSearch: "Quick search",
    navGallery: "Gallery",
    navLicenses: "Sources & licenses",
    switchLangTip: "Switch language to Chinese",

    heroEyebrow: "Open Source · Curated Archive",
    heroDesc: "Try live components, motion and shaders. Copy the code.",
    statLive: "Live previews",
    statCode: "With source",
    statSources: "Libraries",
    featuredTitle: "Featured demos",
    viewSource: "View source",

    searchPlaceholder: "Search components",
    clearSearch: "Clear search",
    all: "All",
    sources: "Sources",
    allSources: "All Sources",
    filterSourcesPlaceholder: "Find a source…",
    liveOnly: "Live only",
    liveOnlyTip: "Show only components with live previews",
    allLicenses: "All Licenses",
    densityCompact: "Switch to 3-column grid",
    densityWide: "Switch to 2-column gallery",

    itemsCount: (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "component" : "components"}`,
    showingCount: (n: number) => `Showing ${n}`,
    filterSourcePrefix: "Source",
    filterLicensePrefix: "License",
    resetAll: "Clear filters",
    gridHint: "Open a component to see its source",
    emptyTitle: "No matching components",
    emptySub: "Try another keyword or remove a filter.",
    restoreAll: "Show all components",
    loadMore: "Load more",
    remaining: (n: number) => `${n.toLocaleString("en-US")} left`,

    peek: "Quick view",
    peekTitle: "Try this component",
    linkOnly: "Link Only",
    linkOnlyLong: "Link Only · Unverified License",
    linkOnlyHint: "Indexed with attribution only; source is not mirrored",
    filesCount: (n: number) => `${n} ${n === 1 ? "file" : "files"}`,
    codePromptBadge: "Source · Prompt",
    codeOnlyBadge: "Source only",

    palettePlaceholder: "Name, tag or source",
    paletteQuick: "Quick Jump",
    paletteEmpty: (q: string) => `No components matching "${q}"`,
    paletteHint: "↑↓ Navigate · Enter to open",
    paletteCount: (n: number) => `${n} ${n === 1 ? "result" : "results"}`,

    replay: "Replay",
    replayFull: "↻ Replay",
    copyCode: "Copy code",
    copyAllCode: "Copy all files",
    copyPrompt: "Copy prompt",
    copyCmd: "Copy Command",
    copied: "Copied",
    detailAndSource: "Open details",
    openOriginal: "Visit site ↗",
    openStandalone: "New tab ↗",
    liveStageBadge: "Live preview",
    loadingItem: "Loading component…",
    notFoundItem: "Component not found.",
    backGallery: "Back to gallery",
    loadingGallery: "Loading the library…",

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
    relatedTitle: "Related components",
    browseAllFrom: (name: string) => `Browse all from ${name} →`,
    linesCount: (n: number) => `${n} lines`,

    provenanceTitle: "Source & license",
    sameSource: "Browse source →",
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
    sourceCountCode: (n: number) => `${n} with code`,
    sourceCountLink: (n: number) => `${n} link-only`,
    browseSourceItems: "Browse components →",

    footerLead: "An archive of open-source UI and motion",
    footerRight: "Third-party code belongs to its authors",
  },
} as const;

export function useT() {
  const [lang, set] = useLang();
  return { lang, setLang: set, t: MESSAGES[lang] };
}
