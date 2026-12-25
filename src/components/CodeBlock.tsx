import { useEffect, useState } from "react";
import type { CodeFile } from "@/data/types";
import { useT } from "@/lib/i18n";
import { CopyButton } from "./CopyButton";

type Highlighter = {
  highlight: (code: string, options: { language: string; ignoreIllegals: boolean }) => { value: string };
};

let highlighter: Promise<Highlighter> | null = null;

function languageOf(language: string) {
  const name = language.toLowerCase();
  if (name === "html" || name === "xml" || name === "svg") return "xml";
  if (name === "css") return "css";
  if (name === "js" || name === "javascript" || name === "jsx") return "javascript";
  return "typescript";
}

function getHighlighter() {
  highlighter ??= (async () => {
    const core = await import("highlight.js/lib/core");
    const [javascript, typescript, xml, css] = await Promise.all([
      import("highlight.js/lib/languages/javascript"),
      import("highlight.js/lib/languages/typescript"),
      import("highlight.js/lib/languages/xml"),
      import("highlight.js/lib/languages/css"),
    ]);
    const hljs = core.default;
    hljs.registerLanguage("javascript", javascript.default);
    hljs.registerLanguage("typescript", typescript.default);
    hljs.registerLanguage("xml", xml.default);
    hljs.registerLanguage("css", css.default);
    return hljs;
  })();
  return highlighter;
}

export function CodeBlock({ files }: { files: CodeFile[] }) {
  const { t } = useT();
  const [idx, setIdx] = useState(0);
  const [html, setHtml] = useState("");
  const current = files[Math.min(idx, Math.max(files.length - 1, 0))];

  useEffect(() => {
    if (!current) return;
    let cancel = false;
    setHtml("");
    getHighlighter().then((hljs) => {
      if (cancel) return;
      setHtml(hljs.highlight(current.content, { language: languageOf(current.language), ignoreIllegals: true }).value);
    });
    return () => {
      cancel = true;
    };
  }, [current]);

  if (!files.length || !current) return null;

  const lineCount = current.content.split("\n").length;

  return (
    <div className="code-frame" data-testid="code-block">
      <div className="flex items-center gap-2 border-b border-[var(--color-line)] bg-[#0b0b0e] px-3.5 py-2.5">
        <span className="flex gap-1.5 pr-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
        <div className="flex items-center gap-1 overflow-x-auto">
          {files.map((file, index) => (
            <button
              key={file.path + index}
              type="button"
              onClick={() => setIdx(index)}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11.5px] font-mono transition-colors cursor-pointer ${
                index === idx
                  ? "bg-white/10 text-[var(--color-ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"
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
      <pre>
        {html ? (
          <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <code>{current.content}</code>
        )}
      </pre>
    </div>
  );
}
