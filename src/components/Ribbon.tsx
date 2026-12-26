import { memo, useEffect, useRef } from "react";
import { useTheme } from "@/lib/theme";

// A stack of fine curves, drawn once at the display resolution. No continuous
// animation loop or GPU context competing with the interactive examples.
function draw(canvas: HTMLCanvasElement, dark: boolean) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(Math.max(1.5, window.devicePixelRatio), 2);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  if (canvas.width === w && canvas.height === h && canvas.dataset.tone === String(dark)) return;
  canvas.width = w;
  canvas.height = h;
  canvas.dataset.tone = String(dark);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(w / 950, h / 300);
  ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
  const style = getComputedStyle(canvas);
  const color = (v: string) => style.getPropertyValue("--ribbon-" + v).trim();
  const base = color("blue");
  const edge = color("ice");
  const violet = color("violet");
  const pink = color("rose");

  for (let layer = 0; layer < 2; layer++) {
    const n = layer ? 142 : 62;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const arc = Math.sin(t * Math.PI);
      const ink = ctx.createLinearGradient(0, 0, 965, 0);
      ink.addColorStop(0, base);
      ink.addColorStop(0.22 + t * 0.19, edge);
      ink.addColorStop(0.46 + t * 0.09, base);
      ink.addColorStop(0.6 + t * 0.08, violet);
      ink.addColorStop(0.72 + t * 0.12, t < 0.42 ? pink : edge);
      ink.addColorStop(1, base);
      ctx.strokeStyle = ink;
      const ridge = Math.pow(0.5 + 0.5 * Math.cos(7 * t + 0.2), 4);
      ctx.globalAlpha = (layer ? 0.55 : 0.22) * (0.42 + ridge * 0.52 + 0.16 * arc);
      ctx.lineWidth = (i % 5 === 0 ? 1.05 : 0.7) + ridge * 0.4;
      ctx.beginPath();
      if (layer === 0) {
        ctx.moveTo(0, 135 + 72 * t);
        ctx.bezierCurveTo(180, 178 - 130 * t, 323, 18 + 235 * t, 475, 99 + 158 * t);
        ctx.bezierCurveTo(675, 208 + 135 * t, 709, 77 + 155 * t, 999, 5 + 243 * t);
      } else {
        ctx.moveTo(-15, 256 - 153 * t);
        ctx.bezierCurveTo(151 + 188 * t, 312 - 302 * t, 212 + 34 * t, 51 + 180 * t, 391 + 94 * t, 125 + 91 * t);
        ctx.bezierCurveTo(556 + 68 * t, 194 + 10 * t, 535 + 185 * t, 311 - 302 * t, 750 + 50 * t, 131 - 104 * t);
        ctx.bezierCurveTo(834 + 30 * t, 60 - 24 * t, 945 - 20 * t, 0 + 142 * t, 1020, 12 + 214 * t);
      }
      ctx.stroke();
    }
  }
}

export const Ribbon = memo(function Ribbon() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [theme] = useTheme();
  useEffect(() => {
    const element = canvas.current!;
    const render = () => draw(element, theme === "dark");
    const observer = new ResizeObserver(render);
    observer.observe(element);
    return () => observer.disconnect();
  }, [theme]);
  return <canvas ref={canvas} className="ribbon" aria-hidden="true" />;
});
