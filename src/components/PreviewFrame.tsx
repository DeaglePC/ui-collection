import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Item } from "@/data/types";
import { categoryLabel, itemTitle, useT } from "@/lib/i18n";
import { PreviewMap } from "@/previews/index";
import { observePreview } from "@/lib/viewport-observer";
import { hasLiveVisual as canPreview, offline, previewUrl } from "@/lib/preview-url";
export { canPreview };

const PREVIEW_TIMEOUT = 15_000;

type Props = {
  item: Item;
  interactive?: boolean;
  className?: string;
  height?: number;
  reloadKey?: number;
  unmountOffscreen?: boolean;
};

export const PreviewFrame = memo(function PreviewFrame({
  item, interactive = false, className = "", height, reloadKey = 0, unmountOffscreen = false,
}: Props) {
  const { lang, t } = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [granted, setGranted] = useState(false);
  const live = canPreview(item);
  const staged = live && !!item.stagePage;
  const always = interactive && !unmountOffscreen;
  const show = live && (always || granted);
  const title = itemTitle(item, lang).primary;
  // A thumbnail that only draws pixels has no translated UI to reload.
  // Retain its canvas/context, updating just the accessible document metadata.
  const canvasOnly = !interactive && !offline && item.id !== "radiant-navier-stokes" &&
    (item.sourceId === "radiant" || item.sourceId === "shaders");
  const url = show && item.preview !== "react" ? previewUrl(item, canvasOnly ? undefined : lang, !interactive) : "";
  const request = `${item.id}:${reloadKey}:${url}`;
  const [failed, setFailed] = useState<string>();
  const onFailure = useCallback(() => setFailed(request), [request]);
  const retry = useCallback(() => setFailed(undefined), []);
  // Never retain a failure when the user switches demos, changes the
  // requested document, replays it or scrolls a card out of the live pool.
  if (failed && (!show || failed !== request)) setFailed(undefined);
  const syncCanvas = useCallback((frame: HTMLIFrameElement | null) => {
    const doc = canvasOnly && frame?.contentDocument;
    if (!doc) return;
    doc.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    doc.title = title;
    const label = doc.querySelector(".label");
    if (label) label.textContent = title;
  }, [canvasOnly, lang, title]);
  const isLink = item.kind === "link" || item.preview === "none";
  const size = height ?? (interactive ? item.iframeHeight || 460 : 204);
  const frameHeight = staged && interactive ? Math.max(size,
    item.category === "背景/Shader" || item.sourceId === "cybr" ? 580 : 480) : size;

  useEffect(() => {
    if (always || !live || !ref.current) return;
    return observePreview(ref.current, Boolean(item.heavy), setGranted);
  }, [always, live, item.heavy]);

  return (
    <div
      ref={ref}
      className={`preview-clip ${className}`}
      style={{ height: frameHeight }}
      data-preview-kind={isLink ? "link" : staged ? item.sourceId : item.preview}
      data-preview-mounted={show}
      data-loading={url && failed !== request ? t.loadingPreview : undefined}
    >
      {show && failed === request ? (
        <PreviewFailure retry={retry} />
      ) : show && item.preview === "react" ? (
        <div
          key={`${item.id}-${reloadKey}`}
          data-preview-live="react"
          className={`absolute inset-0 z-[2] ${interactive ? "overflow-auto" : "overflow-hidden pointer-events-none"}`}
          inert={!interactive}
        >
          <PreviewMap id={item.reactPreview} onFailure={onFailure} />
        </div>
      ) : show ? (
        <DemoFrame
          key={`${item.id}-${reloadKey}`}
          title={`${title} · ${t.liveStageBadge}`}
          url={url}
          onFailure={onFailure}
          staged={staged}
          interactive={interactive}
          onCanvas={canvasOnly ? syncCanvas : undefined}
        />
      ) : (
        <div className="stage-poster" aria-hidden={live}>
          <div className="stage-poster-grid" />
          <span className="stage-caption">{item.sourceName} · {categoryLabel(item.category, lang)}</span>
          <strong>{isLink ? t.linkOnlyLong : title}</strong>
          <span>{isLink ? t.linkOnlyHint : live ? t.loadingPreview : offline && item.stagePage
            ? t.onlineStageHint : item.hasPrompt ? t.codePromptBadge : t.codeOnlyBadge}</span>
        </div>
      )}
    </div>
  );
});

function PreviewFailure({ retry }: { retry: () => void }) {
  const { t } = useT();
  useEffect(() => {
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [retry]);
  return (
    <div className="preview-error">
      <span role="status">{t.previewError}</span>
      <button type="button" onClick={retry}>{t.retry}</button>
    </div>
  );
}

type DemoFrameProps = {
  title: string;
  url: string;
  interactive: boolean;
  staged: boolean;
  onFailure: () => void;
  onCanvas?: (frame: HTMLIFrameElement) => void;
};

function DemoFrame({ title, url, interactive, staged, onCanvas, onFailure }: DemoFrameProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const initial = useRef(url);
  const requested = useRef(url);
  const timeout = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    // An iframe can fire load for a browser error page, or never finish.
    // Bound the wait, including redirects that don't match this request.
    el.setAttribute("aria-busy", "true");
    timeout.current = window.setTimeout(onFailure, PREVIEW_TIMEOUT);
    if (requested.current !== url) {
      // Updating iframe.src creates one browser history entry per visible card.
      // Reuse the browsing context and replace its entry on a language change.
      requested.current = url;
      el.classList.remove("is-ready");
      try {
        el.contentWindow!.location.replace(new URL(url, document.baseURI).href);
      } catch {
        el.src = url;
      }
    }
    return () => window.clearTimeout(timeout.current);
  }, [url, onFailure]);

  useLayoutEffect(() => {
    if (frame.current) onCanvas?.(frame.current);
  }, [onCanvas]);

  return (
    <iframe
      ref={frame}
      title={title}
      src={initial.current}
      data-preview-url={url}
      sandbox="allow-scripts allow-same-origin"
      scrolling={interactive ? "auto" : "no"}
      data-preview-live={staged ? "stage" : "iframe"}
      onError={onFailure}
      onLoad={(event) => {
        const el = event.currentTarget;
        if (!offline) {
          const doc = el.contentDocument;
          if (!doc) return onFailure();
          // Ignore a late event from the previous locale or about:blank.
          if (doc.URL !== new URL(url, document.baseURI).href) return;
        }
        window.clearTimeout(timeout.current);
        el.removeAttribute("aria-busy");
        onCanvas?.(el);
        el.classList.add("is-ready");
      }}
      className={`preview-iframe ${interactive ? "" : "pointer-events-none"}`}
      tabIndex={interactive ? 0 : -1}
      aria-hidden={!interactive}
    />
  );
}
