import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  catalogStats,
  categories,
  licenseOptions,
  sourceOptions,
  useCatalog,
} from "@/data/catalog";
import type { Item } from "@/data/types";
import { filterItems, type PreviewModeFilter } from "@/lib/search";
import { categoryLabel, itemTitle, licenseLabel, useT } from "@/lib/i18n";
import { ItemCard } from "@/components/ItemCard";
import { PreviewFrame } from "@/components/PreviewFrame";
import { QuickPeekModal } from "@/components/QuickPeekModal";

const PAGE = 24;

const SPOTLIGHT_IDS = [
  "lucian-001",
  "radiant-aurora-curtain",
  "foundry-text-scramble",
  "thinkingorbs-orb",
  "foundry-spotlight-card",
];

function SpotlightDeck({ items }: { items: Item[] }) {
  const { lang, t } = useT();
  const picks = useMemo(() => {
    const map = new Map(items.map((it) => [it.id, it]));
    const found = SPOTLIGHT_IDS.map((id) => map.get(id)).filter((x): x is Item => Boolean(x));
    return found.length ? found : items.slice(0, 4);
  }, [items]);

  const [idx, setIdx] = useState(0);
  const current = picks[idx % Math.max(1, picks.length)];

  if (!current) return null;
  const { primary, secondary } = itemTitle(current, lang);

  return (
    <div className="bevel-surface hidden lg:flex flex-col overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--color-line)] px-3.5 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="live-dot shrink-0" />
          <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-[var(--color-accent)]">
            {t.featuredTitle}
          </span>
          <span className="text-[11px] text-[var(--color-dim)] truncate">· {current.sourceName}</span>
        </div>
        <div className="flex items-center gap-1">
          {picks.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={itemTitle(p, lang).primary}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                i === idx % picks.length
                  ? "w-5 bg-[var(--color-accent)]"
                  : "w-1.5 bg-[var(--color-line-strong)] hover:opacity-80"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative">
        <PreviewFrame item={current} interactive unmountOffscreen height={186} className="w-full" />
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--color-line)] bg-[var(--color-panel)] px-3.5 py-2.5">
        <div className="min-w-0">
          <div className="truncate text-[13px] font-medium text-[var(--color-ink)]">{primary}</div>
          <div className="truncate text-[11px] font-mono text-[var(--color-dim)]">
            {secondary ? `${secondary} · ` : ""}{categoryLabel(current.category, lang)}
          </div>
        </div>
        <Link
          to={`/item/${current.id}`}
          className="dock-btn !h-7 !px-3 text-[11.5px] shrink-0"
        >
          {t.viewSource}
        </Link>
      </div>
    </div>
  );
}

export function Home() {
  const { lang, t } = useT();
  const { items } = useCatalog();
  const [params, setParams] = useSearchParams();
  const qParam = params.get("q") ?? "";
  const category = params.get("cat") ?? "";
  const source = params.get("src") ?? "";
  const license = params.get("lic") ?? "";
  const mode = (params.get("mode") ?? "") as PreviewModeFilter;

  const [inputQ, setInputQ] = useState(qParam);
  const deferredQ = useDeferredValue(inputQ);
  const [count, setCount] = useState(PAGE);
  const [wide, setWide] = useState(false);
  const [sourceMenuOpen, setSourceMenuOpen] = useState(false);
  const [sourceSearch, setSourceSearch] = useState("");
  const [peekItem, setPeekItem] = useState<Item | null>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputQ(qParam);
  }, [qParam]);

  const patch = useCallback(
    (next: Record<string, string>) => {
      setParams(
        (prev) => {
          const nextParams = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(next)) {
            if (value) nextParams.set(key, value);
            else nextParams.delete(key);
          }
          return nextParams;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  useEffect(() => {
    if (deferredQ !== qParam) {
      patch({ q: deferredQ });
    }
  }, [deferredQ, qParam, patch]);

  useEffect(() => {
    if (!sourceMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setSourceMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSourceMenuOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [sourceMenuOpen]);

  const filtered = useMemo(
    () => filterItems(items, deferredQ, category, source, license, mode),
    [items, deferredQ, category, source, license, mode],
  );

  const shown = useMemo(() => filtered.slice(0, count), [filtered, count]);

  useEffect(() => {
    setCount(PAGE);
  }, [deferredQ, category, source, license, mode]);

  useEffect(() => {
    if (count >= filtered.length) return;
    const el = sentinel.current;
    if (!el) return;
    const revealMore = () => setCount((value) => Math.min(filtered.length, value + PAGE));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) revealMore();
      },
      { rootMargin: "520px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [count, filtered.length]);

  const activeSourceName = useMemo(
    () => sourceOptions.find((s) => s.id === source)?.name ?? "",
    [source],
  );

  const filteredSources = useMemo(() => {
    const kw = sourceSearch.trim().toLowerCase();
    if (!kw) return sourceOptions;
    return sourceOptions.filter(
      (s) => s.name.toLowerCase().includes(kw) || s.id.toLowerCase().includes(kw),
    );
  }, [sourceSearch]);

  const hasAnyFilter = Boolean(deferredQ || category || source || license || mode);
  const handleQuickPeek = useCallback((it: Item) => setPeekItem(it), []);

  return (
    <div className="pb-24">
      {/* Compact Asymmetric Editorial Hero */}
      <section className="mx-auto max-w-[1340px] px-4 sm:px-6 pt-8 pb-7">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-1 mb-4 shadow-[inset_0_1px_0_var(--color-specular)]">
              <span className="live-dot" />
              <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[var(--color-accent)]">
                {t.heroEyebrow}
              </span>
            </div>

            <h1 className="display text-5xl sm:text-6xl leading-[0.96] tracking-tight text-[var(--color-ink)] mb-3.5">
              {t.brand}
              <span className="ml-3 text-[20px] sm:text-[24px] font-normal text-[var(--color-mute)] tracking-normal align-baseline">
                {t.brandArchive}
              </span>
            </h1>

            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--color-ink-2)]">
              {t.heroDesc}
            </p>

            <div className="mt-5 grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-line)] pt-4 text-[12px] sm:text-[12.5px]">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-1.5">
                <span className="font-mono text-[16px] sm:text-[17px] font-medium text-[var(--color-ink)]">
                  {catalogStats.liveCount.toLocaleString()}
                </span>
                <span className="text-[var(--color-mute)]">{t.statLive}</span>
              </div>
              <span className="hidden sm:block h-3 w-px bg-[var(--color-line-strong)]" aria-hidden="true" />
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-1.5">
                <span className="font-mono text-[16px] sm:text-[17px] font-medium text-[var(--color-ink)]">
                  {catalogStats.codeCount.toLocaleString()}
                </span>
                <span className="text-[var(--color-mute)]">{t.statCode}</span>
              </div>
              <span className="hidden sm:block h-3 w-px bg-[var(--color-line-strong)]" aria-hidden="true" />
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-1.5">
                <span className="font-mono text-[16px] sm:text-[17px] font-medium text-[var(--color-ink)]">
                  {catalogStats.sourceCount}
                </span>
                <span className="text-[var(--color-mute)]">{t.statSources}</span>
              </div>
            </div>
          </div>

          <SpotlightDeck items={items} />
        </div>
      </section>

      {/* Sleek Single-Row Sticky Command Dock */}
      <div className="command-dock">
        <div className="mx-auto max-w-[1340px] px-4 sm:px-6 py-2.5">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5">
            <label className="search-well w-full sm:w-64 lg:w-60 shrink-0">
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 text-[var(--color-mute)]">
                <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10.4 10.4 13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                id="catalog-search"
                type="search"
                value={inputQ}
                onChange={(e) => setInputQ(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                autoComplete="off"
              />
              {inputQ ? (
                <button
                  type="button"
                  onClick={() => {
                    setInputQ("");
                    patch({ q: "" });
                  }}
                  className="text-xs text-[var(--color-mute)] hover:text-[var(--color-ink)] px-1 cursor-pointer"
                  aria-label={t.clearSearch}
                >
                  ✕
                </button>
              ) : null}
            </label>

            <div className="ribbon-scroll min-w-0 flex-1">
              <button
                type="button"
                className="chip"
                aria-pressed={!category}
                onClick={() => patch({ cat: "" })}
              >
                {t.all}
              </button>
              {categories.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="chip"
                  aria-pressed={category === name}
                  onClick={() => patch({ cat: category === name ? "" : name })}
                >
                  {categoryLabel(name, lang)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div className="relative" ref={popoverRef}>
                <button
                  type="button"
                  className="dock-btn"
                  data-active={Boolean(source)}
                  onClick={() => setSourceMenuOpen((v) => !v)}
                >
                  <span>{activeSourceName || t.sources}</span>
                  <span className="font-mono text-[10.5px] text-[var(--color-dim)]">
                    {source ? "1" : catalogStats.sourceCount}
                  </span>
                  <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="opacity-70">
                    <path d="M4 6.5L8 10.5L12 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {sourceMenuOpen ? (
                  <div className="modal-in absolute right-0 top-[calc(100%+8px)] z-50 w-[min(420px,92vw)] overflow-hidden rounded-2xl border border-[var(--color-line-strong)] bg-[var(--color-modal-bg)] shadow-[0_28px_72px_var(--color-card-shadow),inset_0_1px_0_var(--color-specular)]">
                    <div className="flex items-center gap-2 border-b border-[var(--color-line)] px-3 py-2.5">
                      <input
                        type="text"
                        value={sourceSearch}
                        onChange={(e) => setSourceSearch(e.target.value)}
                        placeholder={t.filterSourcesPlaceholder}
                        className="flex-1 bg-transparent text-[12.5px] text-[var(--color-ink)] outline-none placeholder:text-[var(--color-dim)]"
                        autoFocus
                      />
                      {source ? (
                        <button
                          type="button"
                          onClick={() => {
                            patch({ src: "" });
                            setSourceMenuOpen(false);
                          }}
                          className="text-[11px] text-[var(--color-accent)] hover:underline cursor-pointer"
                        >
                          {t.allSources}
                        </button>
                      ) : null}
                    </div>
                    <div className="grid max-h-72 grid-cols-2 gap-1 overflow-y-auto p-2">
                      {filteredSources.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            patch({ src: source === opt.id ? "" : opt.id });
                            setSourceMenuOpen(false);
                          }}
                          className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors cursor-pointer ${
                            source === opt.id
                              ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)] font-medium"
                              : "text-[var(--color-ink-2)] hover:bg-[var(--color-panel-2)] hover:text-[var(--color-ink)]"
                          }`}
                        >
                          <span className="truncate">{opt.name}</span>
                          <span className="font-mono text-[10.5px] text-[var(--color-dim)]">{opt.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                className="dock-btn hidden sm:inline-flex"
                data-active={mode === "live"}
                onClick={() => patch({ mode: mode === "live" ? "" : "live" })}
                title={t.liveOnlyTip}
              >
                <span className="live-dot" />
                <span>{t.liveOnly}</span>
              </button>

              <div className="relative hidden xl:inline-flex items-center">
                <select
                  aria-label={t.allLicenses}
                  value={license}
                  onChange={(e) => patch({ lic: e.target.value })}
                  className="dock-btn max-w-[136px] appearance-none pr-7 cursor-pointer outline-none"
                >
                  <option value="">{t.allLicenses}</option>
                  {licenseOptions.map((lic) => (
                    <option key={lic} value={lic}>
                      {licenseLabel(lic, lang)}
                    </option>
                  ))}
                </select>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 text-[var(--color-mute)]"
                >
                  <path d="M4 6.5L8 10.5L12 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <button
                type="button"
                className="dock-btn !px-2.5 hidden md:inline-flex"
                onClick={() => setWide((w) => !w)}
                title={wide ? t.densityCompact : t.densityWide}
                aria-label={wide ? t.densityCompact : t.densityWide}
              >
                {wide ? (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <rect x="1.5" y="2" width="3.5" height="5" rx="1" />
                    <rect x="6.25" y="2" width="3.5" height="5" rx="1" />
                    <rect x="11" y="2" width="3.5" height="5" rx="1" />
                    <rect x="1.5" y="9" width="3.5" height="5" rx="1" />
                    <rect x="6.25" y="9" width="3.5" height="5" rx="1" />
                    <rect x="11" y="9" width="3.5" height="5" rx="1" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <rect x="1.5" y="2" width="5.75" height="5" rx="1" />
                    <rect x="8.75" y="2" width="5.75" height="5" rx="1" />
                    <rect x="1.5" y="9" width="5.75" height="5" rx="1" />
                    <rect x="8.75" y="9" width="5.75" height="5" rx="1" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Gallery Area */}
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 pt-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[var(--color-mute)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[var(--color-ink-2)]">{t.itemsCount(filtered.length)}</span>
            {shown.length < filtered.length ? (
              <span className="text-[var(--color-dim)]">· {t.showingCount(shown.length)}</span>
            ) : null}

            {activeSourceName ? (
              <button
                type="button"
                onClick={() => patch({ src: "" })}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-[11.5px] text-[var(--color-accent)] cursor-pointer"
              >
                {t.filterSourcePrefix}: {activeSourceName} ✕
              </button>
            ) : null}

            {license ? (
              <button
                type="button"
                onClick={() => patch({ lic: "" })}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line-strong)] bg-[var(--color-panel-2)] px-2.5 py-0.5 text-[11.5px] text-[var(--color-ink-2)] cursor-pointer"
              >
                {t.filterLicensePrefix}: {licenseLabel(license, lang)} ✕
              </button>
            ) : null}

            {hasAnyFilter ? (
              <button
                type="button"
                onClick={() => {
                  setInputQ("");
                  setParams(new URLSearchParams(), { replace: true });
                }}
                className="text-[11.5px] text-[var(--color-mute)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:text-[var(--color-ink)] cursor-pointer"
              >
                {t.resetAll}
              </button>
            ) : null}
          </div>

          <span className="hidden sm:inline text-[11.5px] text-[var(--color-dim)]">{t.gridHint}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="panel my-12 py-20 text-center">
            <p className="text-[15px] text-[var(--color-ink-2)] mb-2">{t.emptyTitle}</p>
            <p className="text-[13px] text-[var(--color-mute)] mb-5">{t.emptySub}</p>
            <button
              type="button"
              onClick={() => {
                setInputQ("");
                setParams(new URLSearchParams(), { replace: true });
              }}
              className="load-more"
            >
              {t.restoreAll}
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-4 sm:gap-5 ${
              wide
                ? "grid-cols-1 md:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            }`}
            data-testid="catalog-grid"
          >
            {shown.map((item) => (
              <ItemCard key={item.id} item={item} onQuickPeek={handleQuickPeek} tall={wide} />
            ))}
          </div>
        )}

        {shown.length < filtered.length ? (
          <div className="mt-10 flex flex-col items-center gap-3">
            <div ref={sentinel} className="h-2 w-full" />
            <button
              type="button"
              id="load-more"
              className="load-more"
              onClick={() => setCount((value) => Math.min(filtered.length, value + PAGE))}
            >
              <span>{t.loadMore}</span>
              <span className="font-mono text-[12px] text-[var(--color-mute)]">
                {t.remaining(filtered.length - shown.length)}
              </span>
            </button>
          </div>
        ) : null}
      </div>

      <QuickPeekModal item={peekItem} onClose={() => setPeekItem(null)} />
    </div>
  );
}
