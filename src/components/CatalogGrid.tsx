import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Item } from "@/data/types";
import { ItemCard } from "./ItemCard";
import { useT } from "@/lib/i18n";

const PAGE = 24;
const FIRST_WINDOW = { start: 0, end: PAGE, before: 0, after: 0 };

// Keep one row on either side of the viewport for keyboard navigation
// and fast scrolling. The elastic spacers preserve document height and offsets.
function useWindowedRows(length: number, wide: boolean) {
  const grid = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState(FIRST_WINDOW);

  useLayoutEffect(() => {
    const el = grid.current;
    if (length <= PAGE) {
      // A new search starts with one page. Discard both old spacers before
      // the next intersection can append the second page.
      setRange(FIRST_WINDOW);
      return;
    }
    if (!el) return;
    let frame = 0;
    let columns = 1;
    let step = 0;
    let first = -1;
    let last = -1;
    function update() {
      frame = 0;
      if (!step) return;
      const top = -el!.getBoundingClientRect().top;
      const rows = Math.ceil(length / columns);
      const start = Math.max(0, Math.min(rows - 1, Math.floor(top / step) - 1));
      const end = Math.min(rows, Math.max(start + 1, Math.ceil((top + window.innerHeight) / step) + 1));
      if (first === start && last === end) return;
      first = start;
      last = end;
      setRange({ start: start * columns, end: end * columns, before: start * step, after: (rows - end) * step });
    }
    function measure() {
      const card = el!.firstElementChild;
      if (!card) return;
      const style = getComputedStyle(el!);
      columns = style.gridTemplateColumns.split(" ").length;
      step = card.getBoundingClientRect().height + parseFloat(style.rowGap);
      first = -1;
      update();
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, [length, wide]);

  // Even if the results shrink between measurements, keep a real row for
  // measure() to read instead of slicing beyond the end of the new list.
  const view = length <= PAGE || range.start >= length ? FIRST_WINDOW : range;
  return { grid, ...view };
}

type GridProps = {
  filterKey: string;
  initialCount?: number;
  onCount: (length: number) => void;
  items: Item[];
  wide: boolean;
  onPeek: (item: Item) => void;
};

export const CatalogGrid = memo(function CatalogGrid({ items, wide, onPeek, filterKey, initialCount, onCount }: GridProps) {
  const { t } = useT();
  const [count, setCount] = useState(Math.max(PAGE, initialCount ?? 0));
  const [lastFilter, setLastFilter] = useState(filterKey);
  // Reset the page without discarding live previews that remain in the result.
  if (filterKey !== lastFilter) {
    setLastFilter(filterKey);
    setCount(Math.max(PAGE, initialCount ?? 0));
  }
  const more = useRef<HTMLButtonElement>(null);
  const length = Math.min(count, items.length);
  const hasMore = length < items.length;
  const { grid, start, end, before, after } = useWindowedRows(length, wide);
  useLayoutEffect(() => { onCount(length); }, [length, onCount]);

  useEffect(() => {
    if (!hasMore || !more.current || typeof IntersectionObserver === "undefined") return;
    // Keep the observer across appends. A fresh observer would report the
    // same visible button again before it has left the prefetch area.
    const observer = new IntersectionObserver((entries) => {
      if (entries.at(-1)?.isIntersecting) setCount((n) => Math.min(items.length, n + PAGE));
    }, { rootMargin: "520px" });
    observer.observe(more.current);
    return () => {
      observer.takeRecords();
      observer.disconnect();
    };
  }, [filterKey, hasMore, items.length]);

  return (
    <>
      <div
        ref={grid}
        className={`catalog-grid${wide ? " is-wide" : ""}`}
        data-testid="catalog-grid"
        data-loaded={length}
        role="list"
        style={{ paddingBlock: `${before}px ${after}px` }}
      >
        {items.slice(start, Math.min(end, length)).map((item, i) => (
          <ItemCard key={item.id} item={item} onQuickPeek={onPeek} position={start + i + 1} total={items.length} />
        ))}
      </div>
      {hasMore && (
        <button
          ref={more}
          type="button"
          id="load-more"
          className="load-more"
          onClick={() => setCount((n) => Math.min(items.length, n + PAGE))}
        >
          {t.loadMore} <span>{t.remaining(items.length - length)}</span>
        </button>
      )}
    </>
  );
});
