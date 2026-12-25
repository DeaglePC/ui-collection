import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { categories, sourceOptions, useCatalog } from "@/data/catalog";
import { filterItems, hasLiveVisual } from "@/lib/search";
import { categoryLabel, itemDescription, itemTitle, useT } from "@/lib/i18n";

export function CommandPalette() {
  const { lang, t } = useT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { items } = useCatalog();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("yuanji-palette", onOpen);
    window.addEventListener("yuanji-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("yuanji-palette", onOpen);
      window.removeEventListener("yuanji-search", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    if (!open) return [];
    const list = query.trim() ? filterItems(items, query, "", "", "") : items;
    return list.slice(0, 14);
  }, [open, items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  function goItem(id: string) {
    setOpen(false);
    navigate(`/item/${id}`);
  }

  function goFilter(param: string, value: string) {
    setOpen(false);
    navigate(`/?${param}=${encodeURIComponent(value)}`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/72 px-4 pt-[11vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={t.quickSearch}
    >
      <div
        className="modal-in w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--color-line-strong)] bg-[var(--color-modal-bg)] shadow-[0_36px_100px_var(--color-card-shadow),inset_0_1px_0_var(--color-specular)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-line)] px-4 py-3.5">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 text-[var(--color-accent)]">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.5 10.5 13.8 13.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && results[activeIdx]) {
                e.preventDefault();
                goItem(results[activeIdx].id);
              }
            }}
            placeholder={t.palettePlaceholder}
            className="flex-1 bg-transparent text-[14.5px] text-[var(--color-ink)] outline-none placeholder:text-[var(--color-dim)]"
          />
          <kbd className="kbd">ESC</kbd>
        </div>

        {!query.trim() ? (
          <div className="border-b border-[var(--color-line)] bg-[var(--color-modal-sub)] px-4 py-2.5">
            <div className="mb-1.5 text-[10.5px] tracking-[0.14em] uppercase text-[var(--color-dim)]">{t.paletteQuick}</div>
            <div className="flex flex-wrap gap-1.5">
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => goFilter("cat", cat)}
                  className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel-top)] px-2.5 py-1 text-[11.5px] text-[var(--color-ink-2)] hover:border-[var(--color-accent-border)] hover:text-[var(--color-ink)]"
                >
                  {categoryLabel(cat, lang)}
                </button>
              ))}
              {sourceOptions.slice(0, 4).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => goFilter("src", src.id)}
                  className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel-top)] px-2.5 py-1 text-[11.5px] text-[var(--color-accent)] hover:border-[var(--color-accent-border)]"
                >
                  @{src.name}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-[var(--color-mute)]">{t.paletteEmpty(query)}</div>
          ) : (
            results.map((item, idx) => {
              const { primary, secondary } = itemTitle(item, lang);
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => goItem(item.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    idx === activeIdx ? "bg-[var(--color-panel-2)]" : "hover:bg-[var(--color-panel-2)]/60"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {hasLiveVisual(item) ? <span className="live-dot shrink-0" /> : null}
                      <span className="truncate text-[13.5px] font-medium text-[var(--color-ink)]">{primary}</span>
                      {secondary ? (
                        <span className="truncate text-[11.5px] font-mono text-[var(--color-dim)]">{secondary}</span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 truncate text-[12px] text-[var(--color-mute)]">{itemDescription(item, lang)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 text-[11px]">
                    <span className="rounded-md border border-[var(--color-line)] bg-[var(--color-panel)] px-2 py-0.5 text-[var(--color-ink-2)]">
                      {item.sourceName}
                    </span>
                    <span className="hidden sm:inline text-[var(--color-dim)]">{categoryLabel(item.category, lang)}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--color-line)] bg-[var(--color-modal-sub)] px-4 py-2 text-[11px] text-[var(--color-dim)]">
          <span>{t.paletteHint}</span>
          <span className="font-mono">{t.paletteCount(results.length)}</span>
        </div>
      </div>
    </div>
  );
}
