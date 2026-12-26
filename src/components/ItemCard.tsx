import { memo } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import type { Item } from "@/data/types";
import { categoryLabel, itemDescription, itemTitle, licenseLabel, useT } from "@/lib/i18n";
import { canPreview, PreviewFrame } from "./PreviewFrame";

type Props = {
  item: Item;
  onQuickPeek?: (item: Item) => void;
  position?: number;
  total?: number;
};

export const ItemCard = memo(function ItemCard({ item, onQuickPeek, position, total }: Props) {
  const { lang, t } = useT();
  const { primary, secondary } = itemTitle(item, lang);
  const link = item.kind === "link";
  const description = itemDescription(item, lang);
  return (
    <article
      className={`item-card${link ? " is-link" : ""}`}
      data-item-card={item.id}
      role={position ? "listitem" : undefined}
      aria-posinset={position}
      aria-setsize={total}
    >
      <PreviewFrame item={item} />
      <div className="card-info">
        <div className="card-heading">
          <h3>
            <Link to={`/item/${item.id}`} className="card-link" title={secondary ? `${primary} · ${secondary}` : primary}>
              {primary}
            </Link>
          </h3>
          <span className="card-license">{link ? t.linkOnly : licenseLabel(item.license, lang)}</span>
          <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden />
        </div>
        <div className="card-byline">
          {canPreview(item) && <span className="live-dot" aria-label={t.liveStageBadge} title={t.liveStageBadge} />}
          <span>{item.sourceName}</span>
          <span aria-hidden>·</span>
          <span>{categoryLabel(item.category, lang)}</span>
          {item.fileCount > 0 && <span className="card-files">{t.filesCount(item.fileCount)}</span>}
        </div>
        <p className="card-description">{description}</p>
      </div>
      {onQuickPeek && !link && (
        <button
          type="button"
          onClick={() => onQuickPeek(item)}
          className="card-peek"
          aria-label={`${t.peek} · ${primary}`}
          title={t.peekTitle}
        >
          <Maximize2 size={14} strokeWidth={1.8} aria-hidden />
          <span>{t.peek}</span>
        </button>
      )}
    </article>
  );
});
