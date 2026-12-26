// Only read-only gallery cards share a budget. Studio and quick view are
// interactive and must never wait behind a card (even for the same item).
type Slot = {
  show: (granted: boolean) => void;
  pool: PreviewPool;
};

let scrolling = false;
let scrollTimer = 0;
let observers = 0;
const slots = new WeakMap<Element, Slot>();
let observer: IntersectionObserver | undefined;

class PreviewPool {
  private active = new Set<Slot>();
  private pending = new Set<Slot>();
  private timer = 0;

  constructor(private limit: number, private spacing: number) {}

  drain = () => {
    if (this.timer || scrolling || this.active.size >= this.limit || !this.pending.size) return;
    this.timer = window.setTimeout(() => {
      this.timer = 0;
      const next = this.pending.values().next().value;
      if (scrolling || !next || this.active.size >= this.limit) return;
      this.pending.delete(next);
      this.active.add(next);
      next.show(true);
      this.drain();
    }, this.active.size ? this.spacing : 0);
  };

  update(slot: Slot, visible: boolean) {
    if (visible) {
      if (!this.active.has(slot)) this.pending.add(slot);
    } else {
      this.pending.delete(slot);
      if (this.active.delete(slot)) slot.show(false);
    }
    this.drain();
  }

  prioritize(slot: Slot) {
    if (!this.pending.delete(slot)) return;
    // On a tall display there may be more visible WebGL cards than GPU slots.
    // Hovering or focusing a waiting card makes it live immediately.
    if (this.active.size >= this.limit) {
      const oldest = this.active.values().next().value!;
      this.active.delete(oldest);
      this.pending.add(oldest);
      oldest.show(false);
    }
    this.active.add(slot);
    slot.show(true);
  }
}

// Up to four visible rows on a tall desktop. Stagger expensive shader
// compilation. Their thumbnail clocks separately cap work per frame.
const heavy = new PreviewPool(12, 58);
const normal = new PreviewPool(12, 22);

function settled() {
  scrolling = false;
  normal.drain();
  heavy.drain();
}

function onScroll() {
  scrolling = true;
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(settled, 110);
}

export function observePreview(el: Element, isHeavy: boolean, show: Slot["show"]) {
  const pool = isHeavy ? heavy : normal;
  const slot = { pool, show };
  const prioritize = () => pool.prioritize(slot);
  const card = el.closest("[data-item-card]") ?? el;
  card.addEventListener("pointerenter", prioritize);
  card.addEventListener("focusin", prioritize);
  if (!observers++) window.addEventListener("scroll", onScroll, { passive: true });
  if (typeof IntersectionObserver === "undefined") {
    pool.update(slot, true);
  } else {
    observer ??= new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const match = slots.get(target);
        if (match) match.pool.update(match, isIntersecting);
      }
    });
    slots.set(el, slot);
    observer.observe(el);
  }
  return () => {
    slots.delete(el);
    observer?.unobserve(el);
    card.removeEventListener("pointerenter", prioritize);
    card.removeEventListener("focusin", prioritize);
    pool.update(slot, false);
    if (!--observers) {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollTimer);
      scrolling = false;
    }
  };
}
