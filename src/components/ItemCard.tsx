import { memo } from "react";
import { Link } from "react-router";
import type { Item } from "@/data/types";
import { categoryLabel, itemDescription, itemTitle, licenseLabel, useT } from "@/lib/i18n";
import { PreviewFrame } from "./PreviewFrame";

export const ItemCard = memo(function ItemCard({
  item,
  onQuickPeek,
  tall = false,
}: {
  item: Item;
  onQuickPeek?: (item: Item) => void;
  tall?: boolean;
}) {
  const { lang, t } = useT();
  const hasLive = item.preview === "iframe" || item.preview === "react" || Boolean(item.stagePage);
  const { primary, secondary } = itemTitle(item, lang);
  const desc = itemDescription(item, lang);

  return (
    <Link
      to={`/item/${item.id}`}
      data-item-card={item.id}
      className={`item-card group ${item.kind === "link" ? "is-link" : ""}`}
    >
      <div className="relative border-b border-[var(--color-line)]">
        <PreviewFrame item={item} height={tall ? 248 : 204} />

        {onQuickPeek && item.kind !== "link" ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickPeek(item);
            }}
            className="glass-pill absolute top-2.5 right-2.5 z-[4] inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] opacity-0 transition-opacity duration-200 hover:border-white/35 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
            title={t.peekTitle}
          >
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M9.5 2.5H13.5V6.5M6.5 13.5H2.5V9.5M13.5 2.5L9 7M2.5 13.5L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{t.peek}</span>
          </button>
        ) : null}
      </div>

      <div className="relative z-[3] flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-2.5">
          <h3 className="min-w-0 text-[15px] font-medium leading-snug tracking-tight text-[var(--color-ink)]">
            <span className="block truncate">{primary}</span>
            {secondary ? (
              <span className="mt-0.5 block truncate font-mono text-[11px] font-normal text-[var(--color-dim)]">
                {secondary}
              </span>
            ) : null}
          </h3>
          {item.kind === "link" ? (
            <span className="badge-link shrink-0 rounded-full px-2 py-0.5 text-[10px] leading-4">{t.linkOnly}</span>
          ) : (
            <span className="shrink-0 rounded-full border border-[var(--color-line)] bg-[var(--color-panel-2)] px-2 py-0.5 font-mono text-[10px] leading-4 text-[var(--color-mute)]">
              {licenseLabel(item.license, lang)}
            </span>
          )}
        </div>

        <p className="line-clamp-2 text-[12.5px] leading-relaxed text-[var(--color-ink-2)]/90">{desc}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5 text-[11px] text-[var(--color-mute)]">
          <div className="flex min-w-0 items-center gap-1.5 truncate">
            {hasLive ? <span className="live-dot shrink-0" title={t.liveStageBadge} /> : null}
            <span className="truncate font-medium text-[var(--color-ink-2)]">{item.sourceName}</span>
            <span className="text-[var(--color-dim)]">/</span>
            <span className="truncate text-[var(--color-dim)]">{categoryLabel(item.category, lang)}</span>
          </div>
          {item.fileCount > 0 ? (
            <span className="shrink-0 font-mono text-[10px] text-[var(--color-dim)]">{t.filesCount(item.fileCount)}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
});
