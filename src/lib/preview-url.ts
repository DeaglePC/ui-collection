import type { Item } from "@/data/types";
import type { Lang } from "@/lib/i18n";

export const offline = typeof location !== "undefined" && location.protocol === "file:";

// ES module stages need an HTTP origin. Standalone HTML and bundled React
// examples can still be opened from the downloadable file build.
export function hasLiveVisual(item: Item) {
  return item.kind !== "link" && (item.preview === "iframe" || item.preview === "react" ||
    Boolean(item.stagePage && item.stageSlug && !offline));
}

/** Share the same preview entry point across cards, quick view, studio and new tabs. */
export function previewUrl(item: Item, lang: Lang | undefined, fit = false) {
  const stage = item.stagePage && item.stageSlug;
  const localized = item.sourceId === "lucian" || item.sourceId === "foundry44" ||
    (item.sourceId === "cuekit" && item.preview === "iframe");
  const src = stage ? `./${item.stagePage}` : localized
    ? `./previews/localized/${lang}/${item.id}.html`
    : fit && item.sourceId === "radiant" ? `./previews/localized/cards/${item.id}.html`
    : item.iframeSrc?.replace(/^\//, "./");
  if (!src) return "";
  const params = new URLSearchParams(lang ? { lang } : {});
  if (!fit && lang === "zh" && (item.sourceId === "radiant" || item.sourceId === "shaders")) {
    params.set("label", item.nameZh);
  }
  if (stage) params.set("name", stage);
  if (fit) params.set("fit", "1");
  return `${src}${src.includes("?") ? "&" : "?"}${params}`;
}
