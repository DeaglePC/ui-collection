import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { previewUrl } from "@/lib/preview-url";
import { ensureFullCatalog, getRelatedItems, useItem } from "@/data/catalog";
import { useItemSource } from "@/data/use-item-source";
import { categoryLabel, filterDisplayTags, itemDescription, itemNoticeText, itemTitle, licenseLabel, useT } from "@/lib/i18n";
import { PreviewFrame, canPreview as hasPreview } from "@/components/PreviewFrame";
import { CodeBlock } from "@/components/CodeBlock";
import { SourceBlock } from "@/components/SourceBlock";
import { CopyButton } from "@/components/CopyButton";
import { ItemCard } from "@/components/ItemCard";

type ViewportMode = "full" | "tablet" | "mobile";
type BackdropMode = "dark" | "grid" | "light";

export default function ItemPage() {
  const { lang, t } = useT();
  const { id } = useParams();
  const { item, loading, loaded, failed } = useItem(id);
  const { source, files, allCode, prompt, payloadFailed, retry, hasExample, original, toggleOriginal } = useItemSource(item);
  const [viewport, setViewport] = useState<ViewportMode>("full");
  const [backdrop, setBackdrop] = useState<BackdropMode>("dark");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setViewport("full");
    setBackdrop("dark");
    setReloadKey(0);
  }, [id]);

  const related = useMemo(() => (item ? getRelatedItems(item, 6) : []), [item, loaded]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-28 text-center font-mono text-sm text-[var(--color-mute)]">
        {t.loadingItem}
      </div>
    );
  }

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <p className="text-[var(--color-mute)] mb-4">{failed ? t.loadFailed : t.notFoundItem}</p>
        {failed && <button className="dock-btn" onClick={() => void ensureFullCatalog()}>{t.retry}</button>}
        <Link to="/" className="load-more">
          {t.backGallery}
        </Link>
      </div>
    );
  }

  const { primary, secondary } = itemTitle(item, lang);
  const desc = itemDescription(item, lang);
  const originalUrl = source?.originalUrl || item.originalUrl || item.sourceUrl;
  const rawInstall = source?.install || item.install;
  const install = lang === "en" ? rawInstall.replace(/^仓库 /, "Repository: ").replace(" 与 ", " and ") : rawInstall;
  const notice = (lang === "en" ? source?.noticeEn : undefined) ?? itemNoticeText(source?.notice || item.notice, lang);
  const displayTags = filterDisplayTags(item.tags, lang);
  const waiting = source === null && (item.fileCount > 0 || item.hasPrompt);

  const canPreview = hasPreview(item);
  const standaloneHref = canPreview ? previewUrl(item, lang) : "";

  const stageWidthClass =
    viewport === "mobile"
      ? "max-w-[390px]"
      : viewport === "tablet"
        ? "max-w-[768px]"
        : "max-w-full";

  const backdropClass =
    backdrop === "grid"
      ? "studio-grid-bg"
      : backdrop === "light"
        ? "bg-[#f5f3ef]"
        : "bg-[#060709]";

  return (
    <div className="shell studio py-8 pb-24" data-testid="item-detail">
      <nav className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[var(--color-mute)] mb-6">
        <Link to="/" className="hover:text-[var(--color-ink)] transition-colors">
          {t.navGallery}
        </Link>
        <span className="text-[var(--color-dim)]">/</span>
        <Link to={`/?src=${encodeURIComponent(item.sourceId)}`} className="hover:text-[var(--color-ink)] transition-colors">
          {item.sourceName}
        </Link>
        <span className="text-[var(--color-dim)]">/</span>
        <span className="text-[var(--color-ink-2)]">{primary}</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-5 mb-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Link
              to={`/?cat=${encodeURIComponent(item.category)}`}
              className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-2.5 py-0.5 text-[11px] text-[var(--color-ink-2)] hover:border-[var(--color-accent-border)]"
            >
              {categoryLabel(item.category, lang)}
            </Link>
            <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-mute)]">
              {licenseLabel(item.license, lang)}
            </span>
            {canPreview ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-emerald)]/30 bg-[var(--color-emerald)]/10 px-2.5 py-0.5 text-[11px] text-[var(--color-emerald)]">
                <span className="live-dot" />
                {t.liveStageBadge}
              </span>
            ) : null}
            {item.kind === "link" ? (
              <span className="badge-link rounded-full px-2.5 py-0.5 text-[11px]">{t.linkOnlyLong}</span>
            ) : null}
          </div>
          <h1 className="display text-4xl sm:text-5xl leading-[1.04] text-[var(--color-ink)]">{primary}</h1>
          {secondary ? <p className="mt-1.5 font-mono text-[13px] text-[var(--color-dim)]">{secondary}</p> : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {files.length ? (
            <CopyButton
              text={allCode}
              label={files.length === 1 ? t.copyCode : t.copyAllCode}
            />
          ) : null}
          {prompt ? <CopyButton text={prompt} label={t.copyPrompt} /> : null}
          <a
            href={originalUrl}
            target="_blank"
            rel="noreferrer"
            className="dock-btn !h-8 !px-3.5 text-[12px]"
          >
            {t.openOriginal}
          </a>
        </div>
      </div>

      <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--color-ink-2)] mb-7">{lang === "en" && source?.hintEn ? source.hintEn : desc}</p>

      <section className="bevel-surface overflow-hidden rounded-2xl mb-10">
        {canPreview ? (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-2.5">
            <div className="flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-[var(--color-well)] p-0.5 text-[11.5px]">
              {(
                [
                  ["full", t.vpDesktop],
                  ["tablet", t.vpTablet],
                  ["mobile", t.vpMobile],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={viewport === k}
                  onClick={() => setViewport(k)}
                  className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                    viewport === k
                      ? "bg-[var(--color-cta-bg)] text-[var(--color-cta-ink)] font-medium"
                      : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-full border border-[var(--color-line)] bg-[var(--color-well)] p-0.5 text-[11.5px]">
                {(
                  [
                    ["dark", t.bgDark],
                    ["grid", t.bgGrid],
                    ["light", t.bgLight],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={backdrop === k}
                    onClick={() => setBackdrop(k)}
                    className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                      backdrop === k
                        ? "bg-[var(--color-cta-bg)] text-[var(--color-cta-ink)] font-medium"
                        : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="dock-btn !h-7 !px-2.5 text-[11.5px]"
              >
                {t.replayFull}
              </button>

              {standaloneHref ? (
                <a
                  href={standaloneHref}
                  target="_blank"
                  rel="noreferrer"
                  className="dock-btn !h-7 !px-2.5 text-[11.5px]"
                >
                  {t.openStandalone}
                </a>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className={`p-3 sm:p-4 transition-colors duration-300 ${backdropClass}`}>
          <div className={`mx-auto w-full transition-[max-width] duration-300 ease-out ${stageWidthClass}`}>
            <PreviewFrame
              item={item}
              interactive={canPreview}
              reloadKey={reloadKey}
              className="rounded-xl border border-[var(--color-line)]"
              height={canPreview ? undefined : 180}
            />
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_21rem] gap-8">
        <div className="order-1 lg:order-2 min-w-0">
          <div className="lg:sticky lg:top-20 space-y-4">
            <SourceBlock item={item} originalUrl={originalUrl} prominent />
            {displayTags.length ? (
              <div className="panel p-4">
                <div className="text-[10.5px] font-mono tracking-[0.15em] uppercase text-[var(--color-dim)] mb-2.5">
                  {t.tagsTitle}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {displayTags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/?q=${encodeURIComponent(tag)}`}
                      className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel-2)] px-2.5 py-0.5 text-[11.5px] text-[var(--color-mute)] hover:border-[var(--color-accent-border)] hover:text-[var(--color-ink)]"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="order-2 lg:order-1 min-w-0 space-y-7">
          {payloadFailed ? (
            <div role="alert" className="panel p-4">
              {t.payloadFailed} <button className="dock-btn" onClick={retry}>{t.retry}</button>
            </div>
          ) : null}
          {install ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[12px] font-mono tracking-[0.14em] uppercase text-[var(--color-mute)]">{t.installCmd}</h2>
                <CopyButton text={install} label={t.copyCmd} />
              </div>
              <pre className="code-frame px-4 py-3 text-[12.5px] font-mono text-[#a5b4fc] overflow-auto">
                {install}
              </pre>
            </div>
          ) : null}

          {item.hasPrompt && !payloadFailed ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[12px] font-mono tracking-[0.14em] uppercase text-[var(--color-mute)]">{t.aiPrompt}</h2>
                {prompt ? <CopyButton text={prompt} label={t.copyPrompt} /> : null}
              </div>
              <pre className="code-frame p-4 text-[12.5px] leading-relaxed font-mono text-[#e4e4e7] max-h-80 overflow-auto whitespace-pre-wrap">
                {prompt || t.readingPrompt}
              </pre>
            </div>
          ) : null}

          {item.fileCount && !payloadFailed ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[12px] font-mono tracking-[0.14em] uppercase text-[var(--color-mute)]">
                  {hasExample ? (original ? t.originalFile : t.localExample) : t.fullSource(item.fileCount)}
                </h2>
                {hasExample && <button className="text-action" type="button" onClick={toggleOriginal}>
                  {original ? t.showExample : t.showOriginal}
                </button>}
              </div>
              {waiting || !files.length ? (
                <div className="code-frame grid place-items-center h-36 text-sm font-mono text-[var(--color-mute)]">
                  {t.readingSource}
                </div>
              ) : (
                <CodeBlock key={item.id} files={files} />
              )}
            </div>
          ) : null}

          {notice ? (
            <div className="panel p-4 text-[13px] text-[var(--color-mute)] leading-relaxed">{notice}</div>
          ) : null}
        </div>
      </div>

      {related.length ? (
        <section className="mt-16 border-t border-[var(--color-line)] pt-10">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="display text-2xl sm:text-3xl text-[var(--color-ink)]">{t.relatedTitle}</h2>
            <Link
              to={`/?src=${encodeURIComponent(item.sourceId)}`}
              className="text-[12.5px] text-[var(--color-accent)] hover:underline underline-offset-4"
            >
              {t.browseAllFrom(item.sourceName)}
            </Link>
          </div>
          <div className="catalog-grid">
            {related.map((rel) => (
              <ItemCard key={rel.id} item={rel} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
