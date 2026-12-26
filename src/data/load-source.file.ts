import type { ItemSource } from "./types";

type PayloadWindow = Window & { __YJ?: Record<string, ItemSource> };

const empty: ItemSource = { files: [], prompt: "" };
const pending = new Map<string, Promise<ItemSource>>();
const cache = new Map<string, ItemSource>();

/** file:// cannot import ES modules or fetch local files. Each item's source is a classic script. */
export function loadItemSource(id: string): Promise<ItemSource> {
  if (!/^[A-Za-z0-9._-]+$/.test(id)) return Promise.resolve(empty);
  const cached = cache.get(id);
  if (cached) return Promise.resolve(cached);
  const hit = pending.get(id);
  if (hit) return hit;
  const req = new Promise<ItemSource>((resolve) => {
    const script = document.createElement("script");
    script.src = `./assets/payloads/${id}.js`;
    function finish(value: ItemSource) {
      pending.delete(id);
      script.remove();
      resolve(value);
    }
    script.onload = () => {
      const bag = (window as PayloadWindow).__YJ;
      if (!bag || !Object.hasOwn(bag, id)) return finish(empty);
      const value = bag[id];
      delete bag[id];
      if (cache.size >= 32) cache.delete(cache.keys().next().value!);
      cache.set(id, value);
      finish(value);
    };
    script.onerror = () => finish(empty);
    document.head.appendChild(script);
  });
  pending.set(id, req);
  return req;
}
