import { useEffect, useMemo, useRef, useState } from "react";
import type { CodeFile } from "@/data/types";
import { useT } from "@/lib/i18n";
import { CopyButton } from "./CopyButton";

function languageOf(language: string) {
  const name = language.toLowerCase();
  if (name === "html" || name === "xml" || name === "svg") return "xml";
  if (name === "css") return "css";
  if (name === "js" || name === "javascript" || name === "jsx") return "javascript";
  return "typescript";
}

const grammars = {
  javascript: () => import("highlight.js/lib/languages/javascript"),
  typescript: () => import("highlight.js/lib/languages/typescript"),
  xml: () => import("highlight.js/lib/languages/xml"),
  css: () => import("highlight.js/lib/languages/css"),
};

const cache = new WeakMap<CodeFile, string>();
async function highlight(file: CodeFile) {
  const language = languageOf(file.language);
  // JSX requires XML. Embedded script/style tags in an HTML demo also need
  // their respective grammars. Load only what's present in this source.
  const names: Array<keyof typeof grammars> = [language];
  if (language === "xml") {
    if (/<script\b/i.test(file.content)) names.push("javascript");
    if (/<style\b/i.test(file.content)) names.push("css");
  } else if (language !== "css") names.push("xml");
  const [{ default: hljs }, ...modules] = await Promise.all([
    import("highlight.js/lib/core"), ...names.map((name) => grammars[name]()),
  ]);
  names.forEach((name, i) => {
    if (!hljs.getLanguage(name)) hljs.registerLanguage(name, modules[i].default);
  });
  const html = hljs.highlight(file.content, { language, ignoreIllegals: true }).value;
  cache.set(file, html);
  return html;
}

export function CodeBlock({ files }: { files: CodeFile[] }) {
  const { t } = useT();
  const [idx, setIdx] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const [, setRendered] = useState<CodeFile>();
  const current = files[Math.min(idx, files.length - 1)];
  const lineCount = useMemo(() => current?.content.split("\n").length ?? 0, [current]);
  useEffect(() => {
    if (!current || !root.current) return;
    const pre = root.current.querySelector("pre")!;
    pre.scrollTop = pre.scrollLeft = 0;
    if (cache.has(current) || current.content.length > 120_000) return;
    let cancel = false;
    const start = () => {
      highlight(current).then(() => { if (!cancel) setRendered(current); })
        .catch(() => { /* Plain source remains readable and copyable offline. */ });
    };
    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => { cancel = true; };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      start();
    }, { rootMargin: "250px" });
    observer.observe(root.current);
    return () => { cancel = true; observer.disconnect(); };
  }, [current]);

  if (!current) return null;
  const html = cache.get(current);
  return (
    <div className="code-frame" data-testid="code-block" ref={root}>
      <div className="flex items-center gap-2 border-b border-[var(--color-line)] bg-[#0b0b0e] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {files.map((file, index) => (
            <button
              key={file.path + index}
              type="button"
              title={file.path}
              aria-pressed={file === current}
              onClick={() => setIdx(index)}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-[11.5px] font-mono transition-colors ${
                file === current ? "bg-white/10 text-[var(--color-ink)]" : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"
              }`}
            >
              {file.path.split("/").slice(-2).join("/")}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2.5 shrink-0">
          <span className="hidden sm:inline font-mono text-[10.5px] text-[var(--color-dim)]">
            {t.linesCount(lineCount)} · {current.language || "code"}
          </span>
          <CopyButton text={current.content} label={t.copyCode} />
        </div>
      </div>
      <pre tabIndex={0} aria-label={current.path}>
        {html ? <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} /> : <code>{current.content}</code>}
      </pre>
    </div>
  );
}
