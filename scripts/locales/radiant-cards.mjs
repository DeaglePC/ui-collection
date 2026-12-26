import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// This runs only inside a generated, read-only thumbnail. Leave the source,
// standalone demo, studio and quick view at their native resolution and speed.
function thumbnailClock() {
  const pending = new Map();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const card = window.frameElement?.closest("[data-item-card]");
  let id = 0;
  let frame = 0;
  let last = -Infinity;
  let painted = 0;

  function schedule() {
    if (frame || !pending.size || (reduced.matches && painted >= 4)) return;
    frame = requestAnimationFrame(tick);
  }

  function tick(time) {
    frame = 0;
    // Stop invisible work in the host by unmounting. In view, give the card
    // under the pointer full refresh rate and share GPU time across the rest.
    const focused = card?.matches(":hover, :focus-within");
    if (focused || time - last >= 49) {
      last = time;
      painted++;
      const batch = Array.from(pending);
      for (const [token, callback] of batch) {
        if (pending.delete(token)) callback(time);
      }
    }
    schedule();
  }

  function reset() {
    painted = 0;
    schedule();
  }

  window.addEventListener("resize", reset);
  reduced.addEventListener("change", reset);
  return {
    request(callback) {
      pending.set(++id, callback);
      schedule();
      return id;
    },
    cancel(token) { pending.delete(token); },
  };
}

export function generateRadiantCard(root, item) {
  const original = readFileSync(join(root, "public", item.iframeSrc), "utf8");
  const output = join(root, "public/previews/localized/cards");
  mkdirSync(output, { recursive: true });
  const page = original
    .replace(/\b(?:window\.)?requestAnimationFrame\s*\(/g, "__cardClock.request(")
    .replace(/\b(?:window\.)?cancelAnimationFrame\s*\(/g, "__cardClock.cancel(")
    .replace(/\bwindow\.devicePixelRatio\b/g, "1")
    .replace('src="./_fit.js"', 'src="../../_fit.js"')
    .replace("</head>", () => '<script>const __cardClock = (' + thumbnailClock.toString() + ')();</script>\n</head>');
  writeFileSync(join(output, item.id + ".html"), page);
}
