import { Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { enableStageEn } from "../src/lib/stage-i18n";
import "./cybr.css";

const loaders = import.meta.glob("./mounts/*.tsx");

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <p className="cybr-fallback" data-cybr="error">
          这个组件没有跑起来：{this.state.error.message}
        </p>
      );
    }
    return this.props.children;
  }
}

function Missing({ name }: { name: string }) {
  return (
    <p className="cybr-fallback" data-cybr="error">
      没有找到「{name}」的预览。
    </p>
  );
}

async function boot() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  const sp = new URLSearchParams(location.search);
  const name = sp.get("name") || "";
  enableStageEn(rootEl);
  if (sp.get("fit") === "1") {
    const style = document.createElement("style");
    style.textContent = "html,body,#root{overflow:hidden!important;height:100%!important;scrollbar-width:none!important}.cybr-stage{min-height:100vh!important;padding:12px 14px!important}.cybr-stage-fill>:not(button){min-height:0!important}";
    document.head.appendChild(style);
    const rescale = () => {
      const body = document.body;
      const stage = document.querySelector<HTMLElement>(".cybr-stage");
      if (!body || !stage) return;
      body.style.zoom = "1";
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const sw = Math.max(stage.scrollWidth, body.scrollWidth, 1);
      const sh = Math.max(stage.scrollHeight, body.scrollHeight, 1);
      const scale = Math.max(0.42, Math.min(1, vw / sw, vh / sh));
      if (scale < 0.99) body.style.zoom = scale.toFixed(3);
    };
    window.addEventListener("resize", rescale);
    setTimeout(() => { rescale(); requestAnimationFrame(rescale); setTimeout(rescale, 240); }, 50);
  }
  const key = `./mounts/${name}.tsx`;
  const load = loaders[key];
  if (!name || !load) {
    createRoot(rootEl).render(<Missing name={name || "未命名"} />);
    return;
  }
  try {
    const mod = (await load()) as { default: () => ReactNode };
    const Mount = mod.default;
    createRoot(rootEl).render(
      <Boundary>
        <div data-cybr="ok" style={{ minHeight: "100%" }}>
          <Mount />
        </div>
      </Boundary>,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "未知错误";
    createRoot(rootEl).render(<p className="cybr-fallback" data-cybr="error">这个组件没有跑起来：{message}</p>);
  }
}

void boot();
