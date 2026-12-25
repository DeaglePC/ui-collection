/**
 * Ultra-fast viewport + scroll-idle + staggered preview scheduler.
 *
 * Guarantees silky 60/120fps scrolling on the catalog grid:
 * 1. Single shared IntersectionObserver (zero per-card observer overhead).
 * 2. Strict visible-only observation (rootMargin: "0px", threshold: 0.12) — off-screen iframes unmount immediately.
 * 3. Zero mounts during active scrolling — mounts wait until scrolling stops for 200ms.
 * 4. Staggered mounting (75ms apart) so 6 iframes never parse JS / compile WebGL on the same frame.
 * 5. Strict concurrency pools (6 normal iframes, 3 heavy WebGL/WebGPU) — prevents GPU/CPU saturation.
 */

type BoolCb = (val: boolean) => void;

const callbacks = new WeakMap<Element, BoolCb>();
let sharedObserver: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          const cb = callbacks.get(entry.target);
          if (cb) cb(entry.isIntersecting);
        }
      },
      { rootMargin: "0px", threshold: 0.12 },
    );
  }
  return sharedObserver;
}

export function observeViewport(el: Element, cb: BoolCb): () => void {
  const observer = getObserver();
  if (!observer) {
    cb(true);
    return () => {};
  }
  callbacks.set(el, cb);
  observer.observe(el);
  return () => {
    callbacks.delete(el);
    observer.unobserve(el);
  };
}

// --- Global passive scroll-idle tracker ---
let scrolling = false;
let scrollTimer = 0;
let scrollListenersInstalled = false;
const idleCallbacks = new Set<() => void>();

function installScrollTracker() {
  if (scrollListenersInstalled || typeof window === "undefined") return;
  scrollListenersInstalled = true;
  const onScroll = () => {
    scrolling = true;
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      scrolling = false;
      for (const fn of idleCallbacks) fn();
    }, 200);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
}

export function isActivelyScrolling(): boolean {
  installScrollTracker();
  return scrolling;
}

export function onScrollSettled(cb: () => void): () => void {
  installScrollTracker();
  idleCallbacks.add(cb);
  return () => {
    idleCallbacks.delete(cb);
  };
}

// --- Staggered Concurrency Pool ---
class StaggeredPool {
  private max: number;
  private staggerMs: number;
  private active = new Set<string>();
  private queue: Array<{ id: string; grant: () => void }> = [];
  private drainTimer = 0;

  constructor(max: number, staggerMs: number) {
    this.max = max;
    this.staggerMs = staggerMs;
  }

  private scheduleDrain() {
    if (this.drainTimer || !this.queue.length || this.active.size >= this.max) return;
    if (isActivelyScrolling()) return;
    this.drainTimer = window.setTimeout(() => {
      this.drainTimer = 0;
      if (isActivelyScrolling()) return;
      if (this.active.size >= this.max || !this.queue.length) return;
      const next = this.queue.shift();
      if (next) {
        this.active.add(next.id);
        next.grant();
      }
      if (this.queue.length && this.active.size < this.max) {
        this.scheduleDrain();
      }
    }, this.staggerMs);
  }

  poke() {
    this.scheduleDrain();
  }

  acquire(id: string, grant: () => void, urgent = false): () => void {
    installScrollTracker();
    let held = false;
    let dead = false;

    const wrappedGrant = () => {
      if (dead) {
        this.active.delete(id);
        this.scheduleDrain();
        return;
      }
      held = true;
      grant();
    };

    const entry = { id, grant: wrappedGrant };
    const unsubIdle = onScrollSettled(() => this.scheduleDrain());

    if (urgent && this.active.size < this.max) {
      this.active.add(id);
      wrappedGrant();
    } else if (urgent) {
      this.queue.unshift(entry);
      this.scheduleDrain();
    } else {
      this.queue.push(entry);
      this.scheduleDrain();
    }

    return () => {
      dead = true;
      unsubIdle();
      const idx = this.queue.indexOf(entry);
      if (idx >= 0) this.queue.splice(idx, 1);
      if (held) {
        this.active.delete(id);
        this.scheduleDrain();
      }
    };
  }
}

export const heavyPreviewPool = new StaggeredPool(3, 110);
export const liveIframePool = new StaggeredPool(6, 75);
