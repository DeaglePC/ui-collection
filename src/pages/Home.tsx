import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigationType, useSearchParams } from "react-router";
import {
  ArrowUpRight, Box, Boxes, ChevronDown, CirclePlay, Grid2x2, Grid3x3, LayoutGrid,
  Search, SlidersHorizontal, Sparkles, X,
} from "lucide-react";
import { catalogStats, categories, ensureFullCatalog, itemById, sourceOptions, useCatalog } from "@/data/catalog";
import type { Item } from "@/data/types";
import { filterItems, type PreviewModeFilter } from "@/lib/search";
import { categoryLabel, licenseLabel, useT } from "@/lib/i18n";
import { CatalogGrid } from "@/components/CatalogGrid";
import { CategoryMenu, FilterMenu } from "@/components/FilterMenu";
import { QuickPeekModal } from "@/components/QuickPeekModal";
import { Ribbon } from "@/components/Ribbon";

const featuredIds = ["lucian-001", "radiant-aurora-curtain", "foundry-text-scramble", "thinkingorbs-orb", "foundry-spotlight-card"];
const number = new Intl.NumberFormat("en-US");
// Keep a small in-memory history for Back from a demo or a quick jump.
const positions = new Map<string, { count: number; top: number; wide: boolean }>();

const Masthead = memo(function Masthead({ onShowcase }: { onShowcase: () => void }) {
  const { t } = useT();
  return (
    <section className="masthead">
      <Ribbon />
      <div className="shell masthead-inner">
        <div className="masthead-copy">
          <h1><span className="sr-only">{t.brand} · </span>{t.brandArchive}</h1>
          <p>{t.heroDesc}</p>
          <ul className="archive-stats">
            <li><Box /><strong>{number.format(catalogStats.total)}</strong>{t.gallerySize}</li>
            <li><CirclePlay /><strong>{number.format(catalogStats.liveCount)}</strong>{t.statLive}</li>
            <li><Boxes /><strong>{catalogStats.sourceCount}</strong>{t.statSources}</li>
          </ul>
        </div>
        <button className="featured-link" type="button" aria-label={t.openPicks} title={t.openPicks} onClick={onShowcase}>
          <Sparkles size={15} aria-hidden /><span>{t.openPicks}</span><ArrowUpRight size={15} aria-hidden />
        </button>
      </div>
    </section>
  );
});

export function Home() {
  const { lang, t } = useT();
  const { items, loaded, failed } = useCatalog();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  // Router updates run in a transition. A controlled input needs a synchronous
  // echo for every keystroke, including the unfinished text of an IME session.
  const [draft, setDraft] = useState(query);
  const composing = useRef(false);
  const category = params.get("cat") ?? "";
  const source = params.get("src") ?? "";
  const license = params.get("lic") ?? "";
  const mode = (params.get("mode") ?? "") as PreviewModeFilter;
  const location = useLocation();
  const action = useNavigationType();
  const restore = useMemo(() => action === "POP" ? positions.get(location.key) : undefined, [action, location.key]);
  const [wide, setWide] = useState(restore?.wide ?? false);
  const loadedCount = useRef(0);
  const rememberCount = useCallback((n: number) => { loadedCount.current = n; }, []);
  const [menu, setMenu] = useState<"filters" | "categories" | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [peekItem, setPeekItem] = useState<Item | null>(null);
  const [slide, setSlide] = useState<number | null>(null);
  const openFeatured = useCallback(() => setSlide(0), []);
  const closePeek = useCallback(() => { setSlide(null); setPeekItem(null); }, []);

  useLayoutEffect(() => {
    // In-place filters use patch() to keep the dock in view. Quick jumps
    // push a new URL without remounting Home, so reset their position too.
    if (action === "REPLACE") return;
    setDraft(query);
    if (restore) setWide(restore.wide);
    const top = restore?.top ?? 0;
    window.scrollTo({ top, behavior: "instant" });
    if (top && window.scrollY !== top) {
      // The virtual spacers are sized in the grid's first layout pass.
      const frame = requestAnimationFrame(() => window.scrollTo({ top, behavior: "instant" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [action, location.key, query, restore]);

  useLayoutEffect(() => {
    // A same-route navigation can shrink the DOM before effect cleanup.
    // Capture the outgoing offset without reading the replacement grid.
    let top = window.scrollY;
    const track = () => { top = window.scrollY; };
    window.addEventListener("scroll", track, { passive: true });
    return () => {
      window.removeEventListener("scroll", track);
      const count = loadedCount.current;
      if (!count) return;
      if (positions.size >= 16) positions.delete(positions.keys().next().value!);
      positions.set(location.key, { count, wide, top });
    };
  }, [location.key, wide]);

  useLayoutEffect(() => {
    const bar = controls.current;
    const popup = bar?.querySelector<HTMLElement>(".filter-menu");
    if (!menu || !bar || !popup) return;
    const place = () => {
      const top = bar.getBoundingClientRect().top + popup.offsetTop;
      popup.style.setProperty("--room", Math.max(100, window.innerHeight - top - 14) + "px");
    };
    if (window.innerHeight - bar.getBoundingClientRect().bottom < 230) {
      bar.scrollIntoView({ block: "start", behavior: "instant" });
    }
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [menu]);

  useEffect(() => {
    function dismiss(event: PointerEvent | FocusEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (controls.current?.contains(target) && target.closest('.filter-menu, button[aria-expanded="true"]')) return;
      setMenu(null);
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") {
        controls.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setMenu(null);
      }
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey &&
          !document.querySelector("dialog[open]") &&
          !(event.target as HTMLElement)?.closest("input,textarea,select,[contenteditable]")) {
        event.preventDefault();
        setMenu(null);
        search.current?.focus();
      }
    }
    document.addEventListener("keydown", key);
    if (menu) {
      document.addEventListener("pointerdown", dismiss);
      document.addEventListener("focusin", dismiss);
    }
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menu]);

  function patch(changes: Record<string, string>) {
    const next = new URLSearchParams(params);
    if ("q" in changes) setDraft(changes.q);
    else if (draft !== query) {
      if (draft) next.set("q", draft);
      else next.delete("q");
    }
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const masthead = controls.current?.parentElement?.previousElementSibling;
    if (masthead) {
      const delta = masthead.getBoundingClientRect().bottom - (document.querySelector("header")?.offsetHeight ?? 0);
      if (delta < 0) window.scrollBy({ top: delta, behavior: "instant" });
    }
    setParams(next, { replace: true });
    if (!("mode" in changes || "lic" in changes)) {
      if (controls.current?.querySelector(".filter-menu")?.contains(document.activeElement)) {
        controls.current.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus({ preventScroll: true });
      }
      setMenu(null);
    }
  }

  function reset() {
    patch({ q: "", cat: "", src: "", lic: "", mode: "" });
  }

  const filtered = useMemo(() => filterItems(items, query, category, source, license, mode),
    [items, query, category, source, license, mode]);
  const selectedSource = sourceOptions.find((s) => s.id === source)?.name;
  const isFiltered = !!(category || source || license || mode || query);
  const toggles = Number(!!source) + Number(!!license) + Number(!!mode);
  const activeMode = mode === "code" ? t.codeFilter : mode === "stage" ? t.stageFilter : t.liveOnly;
  const labels = { cat: categoryLabel(category, lang), src: selectedSource, lic: licenseLabel(license, lang), mode: mode && activeMode };
  const featured = slide === null ? null : itemById(featuredIds[slide]);
  return (
    <div className="gallery">
      <Masthead onShowcase={openFeatured} />
      <div className="catalog-dock">
        <div className="shell catalog-tools" ref={controls}>
          <div className="category-tabs" role="group" aria-label={t.categories}>
            <button type="button" aria-pressed={!category} onClick={() => patch({ cat: "" })}>
              <LayoutGrid aria-hidden size={15} />{t.all}
            </button>
            {categories.slice(0, 7).map((name) => (
              <button key={name} type="button" aria-pressed={category === name}
                onClick={() => patch({ cat: category === name ? "" : name })}>
                {categoryLabel(name, lang)}
              </button>
            ))}
            <button type="button" aria-expanded={menu === "categories"} aria-controls="categories-popover"
              aria-label={t.categories} onClick={() => setMenu(menu === "categories" ? null : "categories")}>
              {t.moreCategories}<ChevronDown aria-hidden size={14} />
            </button>
          </div>
          {menu === "categories" && <CategoryMenu category={category} patch={patch} />}
          <div className="tool-cluster">
            <label className="catalog-input">
              <Search size={16} aria-hidden />
              <input id="catalog-search" ref={search} type="search" value={draft} autoComplete="off"
                aria-label={t.searchPlaceholder} placeholder={t.searchPlaceholder}
                onFocus={() => setMenu(null)}
                onCompositionStart={() => { composing.current = true; }}
                onCompositionEnd={(e) => { composing.current = false; patch({ q: e.currentTarget.value }); }}
                onChange={(e) => {
                  if (composing.current) setDraft(e.currentTarget.value);
                  else patch({ q: e.currentTarget.value });
                }} />
              {draft ? (
                <button type="button" aria-label={t.clearSearch} onClick={() => { patch({ q: "" }); search.current?.focus(); }}>
                  <X size={15} aria-hidden />
                </button>
              ) : <kbd>/</kbd>}
            </label>
            <button className="filters-trigger" type="button" aria-label={t.filterLabel} aria-expanded={menu === "filters"}
              data-active={toggles > 0} aria-controls="filters-popover"
              onClick={() => setMenu(menu === "filters" ? null : "filters")}>
              <SlidersHorizontal size={16} aria-hidden />
              <span>{t.filterLabel}</span>{toggles > 0 && <b>{toggles}</b>}
            </button>
            {menu === "filters" && <FilterMenu license={license} source={source} mode={mode} patch={patch} reset={reset} />}
            <div className="density-control" role="group" aria-label={t.galleryView}>
              <button type="button" onClick={() => setWide(false)} aria-pressed={!wide} title={t.densityCompact} aria-label={t.densityCompact}>
                <Grid3x3 size={17} aria-hidden />
              </button>
              <button type="button" onClick={() => setWide(true)} aria-pressed={wide} title={t.densityWide} aria-label={t.densityWide}>
                <Grid2x2 size={17} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="shell gallery-body">
        {failed && <div role="alert" className="load-error">
          {t.loadFailed} <button type="button" onClick={() => void ensureFullCatalog()}>{t.retry}</button>
        </div>}
        {isFiltered && (
          <div className="active-filters">
            <strong role="status">{loaded || failed ? t.itemsCount(filtered.length) : t.loadingGallery}</strong>
            {Object.entries(labels).map(([key, label]) => label ? (
              <button type="button" key={key} onClick={() => patch({ [key]: "" })}>{label}<X size={13} /></button>
            ) : null)}
            <button className="text-action" type="button" onClick={reset}>{t.resetAll}</button>
          </div>
        )}
        {filtered.length ? (
          <CatalogGrid filterKey={location.search} initialCount={restore?.count} onCount={rememberCount}
            items={filtered} wide={wide} onPeek={setPeekItem} />
        ) : loaded && (
          <section className="empty-results">
            <Search size={25} aria-hidden />
            <h2>{t.emptyTitle}</h2>
            <p>{t.emptySub}</p>
            <button type="button" onClick={reset} className="load-more">{t.restoreAll}</button>
          </section>
        )}
      </div>
      {(peekItem || featured) && (
        <QuickPeekModal
          item={peekItem || featured!} onClose={closePeek}
          carousel={slide === null ? undefined : {
            index: slide, total: featuredIds.length,
            move: (delta) => setSlide((slide + delta + featuredIds.length) % featuredIds.length),
          }}
        />
      )}
    </div>
  );
}
