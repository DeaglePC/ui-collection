import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Item, ItemSource } from "@/data/types";
import { loadItemSource } from "@/data/load-source";
import { categoryLabel, itemDescription, itemTitle, licenseLabel, useT } from "@/lib/i18n";
import { PreviewFrame } from "./PreviewFrame";
import { CopyButton } from "./CopyButton";

export function QuickPeekModal({ item, onClose }: { item: Item | null; onClose: () => void }) {
  const { lang, t } = useT();
  const [source, setSource] = useState<ItemSource | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!item) return;
    let cancel = false;
    setSource(null);
    setReloadKey(0);
    loadItemSource(item.id).then((res) => {
      if (!cancel) setSource(res);
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancel = true;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const { primary, secondary } = itemTitle(item, lang);
  const files = source?.files ?? [];
  const allCode = files.map((f) => `/* ${f.path} */\n${f.content}`).join("\n\n");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${primary} ${t.peek}`}
    >
      <div
        className="modal-in flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--color-line-strong)] bg-[var(--color-modal-bg)] shadow-[0_36px_100px_var(--color-card-shadow),inset_0_1px_0_var(--color-specular)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--color-line)] px-5 py-3.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-[16px] font-medium text-[var(--color-ink)]">{primary}</h2>
              {secondary ? (
                <span className="hidden sm:inline truncate text-[12px] font-mono text-[var(--color-dim)]">{secondary}</span>
              ) : null}
            </div>
            <p className="text-[12px] text-[var(--color-mute)] truncate">
              {item.sourceName} · {categoryLabel(item.category, lang)} · {licenseLabel(item.license, lang)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="dock-btn !h-8 !px-2.5 text-[12px]"
            >
              {t.replay}
            </button>
            {allCode ? <CopyButton text={allCode} label={t.copyCode} className="!h-8 !rounded-full !text-[12px]" /> : null}
            <Link
              to={`/item/${item.id}`}
              onClick={onClose}
              className="inline-flex h-8 items-center rounded-full bg-[var(--color-cta-bg)] !text-[var(--color-cta-ink)] px-3.5 text-[12px] font-medium transition-opacity hover:opacity-90"
            >
              {t.detailAndSource}
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-mute)] hover:text-[var(--color-ink)]"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[var(--color-modal-sub)] p-4">
          <PreviewFrame
            item={item}
            interactive={item.kind !== "link" && item.preview !== "none"}
            height={460}
            reloadKey={reloadKey}
            className="rounded-xl border border-[var(--color-line)]"
          />
          <p className="mt-3.5 px-1 text-[13.5px] leading-relaxed text-[var(--color-ink-2)]">{itemDescription(item, lang)}</p>
        </div>
      </div>
    </div>
  );
}
