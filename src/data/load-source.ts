import type { ItemSource } from "./types";

const empty: ItemSource = { files: [], prompt: "" };
const cache = new Map<string, Promise<ItemSource>>();

export function loadItemSource(id: string): Promise<ItemSource> {
  if (!/^[A-Za-z0-9._-]+$/.test(id)) return Promise.resolve(empty);
  const hit = cache.get(id);
  if (hit) return hit;
  const req = fetch(`./payloads/${encodeURIComponent(id)}.json`)
    .then((res) => (res.ok ? (res.json() as Promise<ItemSource>) : empty))
    .catch(() => empty);
  cache.set(id, req);
  return req;
}
