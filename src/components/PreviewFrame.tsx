import { memo, useEffect, useRef, useState } from "react";
import type { Item } from "@/data/types";
import { categoryLabel, itemTitle, useT } from "@/lib/i18n";
import { PreviewMap } from "@/previews/index";
import { heavyPreviewPool, liveIframePool, observeViewport } from "@/lib/viewport-observer";

function assetUrl(src: string): string {
  if (!src) return src;
  if (src.startsWith("/")) return `.${src}`;
  return src;
}

function withFit(src: string, fit: boolean, sourceId?: string, lang?: string) {
  const url = assetUrl(src);
  const sep = url.includes("?") ? "&" : "?";
  const parts: string[] = [];
  if (fit) {
    parts.push("fit=1");
    if (sourceId === "radiant") parts.push("p=0.5");
  }
  if (lang) parts.push(`lang=${lang}`);
  return parts.length ? `${url}${sep}${parts.join("&")}` : url;
}

function useNearViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeViewport(el, setNear);
  }, []);

  return { ref, near };
}

function useSettledSlot(id: string, active: boolean, heavy: boolean, urgent: boolean) {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    if (!active) {
      setGranted(false);
      return;
    }
    const pool = heavy ? heavyPreviewPool : liveIframePool;
    const release = pool.acquire(id, () => setGranted(true), urgent);
    return () => {
      release();
      setGranted(false);
    };
  }, [id, active, heavy, urgent]);

  return granted;
}

/** Lightweight architectural placeholder shown while off-screen or while scrolling fast. */
function StageArt({ item }: { item: Item }) {
  const { lang } = useT();
  const { primary, secondary } = itemTitle(item, lang);
  return (
    <div className="stage-poster">
      <div className="stage-poster-grid" aria-hidden="true" />
      <div className="relative z-[1] flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono tracking-[0.14em] uppercase text-white/55">
          {item.sourceName}
        </span>
        <span className="text-[10px] text-white/35 font-mono">{categoryLabel(item.category, lang)}</span>
      </div>
      <div className="relative z-[1] my-auto">
        <div className="display text-[20px] leading-tight text-white/85 truncate">{primary}</div>
        {secondary ? <div className="mt-0.5 text-[11px] font-mono text-white/40 truncate">{secondary}</div> : null}
      </div>
    </div>
  );
}

export const PreviewFrame = memo(function PreviewFrame({
  item,
  interactive = false,
  className = "",
  height,
  reloadKey = 0,
  forceLiveStage = false,
  unmountOffscreen = false,
}: {
  item: Item;
  interactive?: boolean;
  className?: string;
  height?: number;
  reloadKey?: number;
  forceLiveStage?: boolean;
  /** Keep off-screen interactive showcases (like Hero Spotlight) paused once scrolled away. */
  unmountOffscreen?: boolean;
}) {
  const { lang, t } = useT();
  const { ref, near } = useNearViewport();
  const [frameReady, setFrameReady] = useState(false);

  const isFileProtocol = typeof location !== "undefined" && location.protocol === "file:";
  const hasStage = Boolean(item.stagePage && item.stageSlug && !isFileProtocol);
  const h = height ?? (interactive ? item.iframeHeight || 460 : 204);

  const isNativeLive = item.preview === "iframe" || item.preview === "react";
  const inView = interactive && !unmountOffscreen ? true : near;
  const wantsAnyLive = inView && (isNativeLive || hasStage) && item.kind !== "link" && item.preview !== "none";
  const heavy = Boolean(item.heavy);
  const urgent = interactive || forceLiveStage;
  const granted = useSettledSlot(`${item.id}:${interactive ? "d" : "c"}`, wantsAnyLive, heavy && !interactive, urgent);
  const showLive = wantsAnyLive && (interactive ? true : granted);

  // Reset fade-in whenever iframe unmounts or reloads
  useEffect(() => {
    if (!showLive) setFrameReady(false);
  }, [showLive, reloadKey, item.id]);

  if (item.preview === "none" || item.kind === "link") {
    return (
      <div className={`preview-clip ${className}`} style={{ height: h }} data-preview-kind="link">
        <div className="stage-poster items-center justify-center text-center gap-2.5">
          <div className="stage-poster-grid" aria-hidden="true" />
          <span className="relative z-[1] badge-link rounded-full px-3 py-1 text-[11px]">{t.linkOnlyLong}</span>
          <span className="relative z-[1] text-[11.5px] text-white/45 max-w-[220px]">
            {t.linkOnlyHint}
          </span>
        </div>
      </div>
    );
  }

  // Live stage components (14 staged libraries)
  if (hasStage) {
    const frameH = interactive
      ? Math.max(h, item.category === "背景/Shader" || item.sourceId === "cybr" ? 580 : 480)
      : h;
    const fitQuery = interactive ? "" : "&fit=1";
    const stageUrl = `./${item.stagePage}?name=${encodeURIComponent(item.stageSlug!)}${fitQuery}&lang=${lang}${reloadKey ? `&r=${reloadKey}` : ""}`;
    return (
      <div
        ref={ref}
        className={`preview-clip ${className}`}
        style={{ height: frameH }}
        data-preview-kind={item.sourceId}
        data-preview-mounted={showLive ? "true" : "false"}
      >
        <StageArt item={item} />
        {showLive ? (
          <iframe
            key={`${reloadKey}-${lang}`}
            title={`${item.nameZh} 实时预览`}
            src={stageUrl}
            sandbox="allow-scripts allow-same-origin"
            scrolling={interactive ? "auto" : "no"}
            loading="lazy"
            data-preview-live="stage"
            onLoad={() => setFrameReady(true)}
            className={`preview-iframe ${frameReady ? "is-ready" : ""} ${interactive ? "" : "pointer-events-none"}`}
            tabIndex={interactive ? 0 : -1}
          />
        ) : null}
      </div>
    );
  }

  // Code-only items without a stage
  if (item.preview === "code") {
    return (
      <div
        ref={ref}
        className={`preview-clip ${className}`}
        style={{ height: h }}
        data-preview-kind="code"
        data-preview-mounted="false"
      >
        <StageArt item={item} />
        <span className="glass-pill absolute right-2.5 bottom-2.5 z-[3] rounded-full px-2.5 py-0.5 text-[10.5px]">
          {item.hasPrompt ? t.codePromptBadge : t.codeOnlyBadge}
        </span>
      </div>
    );
  }

  // Native iframe & React previews
  return (
    <div
      ref={ref}
      className={`preview-clip ${className}`}
      style={{ height: h }}
      data-preview-kind={item.preview}
      data-preview-mounted={showLive ? "true" : "false"}
    >
      <StageArt item={item} />
      {showLive && item.preview === "iframe" && item.iframeSrc ? (
        <iframe
          key={`${reloadKey}-${lang}`}
          title={`${item.nameZh} 预览`}
          src={`${withFit(item.iframeSrc, !interactive, item.sourceId, lang)}${reloadKey ? `&r=${reloadKey}` : ""}`}
          sandbox="allow-scripts allow-same-origin"
          scrolling={interactive ? "auto" : "no"}
          loading="lazy"
          data-preview-live="iframe"
          onLoad={() => setFrameReady(true)}
          className={`preview-iframe ${frameReady ? "is-ready" : ""} ${interactive ? "" : "pointer-events-none"}`}
          tabIndex={interactive ? 0 : -1}
        />
      ) : null}
      {showLive && item.preview === "react" ? (
        <div
          key={reloadKey}
          data-preview-live="react"
          className={`absolute inset-0 z-[2] bg-[#060709] ${interactive ? "overflow-auto" : "overflow-hidden pointer-events-none"}`}
        >
          <PreviewMap id={item.reactPreview} interactive={interactive} />
        </div>
      ) : null}
    </div>
  );
});
