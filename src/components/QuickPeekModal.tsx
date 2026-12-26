import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, RotateCcw, X } from "lucide-react";
import type { Item } from "@/data/types";
import { useItemSource } from "@/data/use-item-source";
import { categoryLabel, itemDescription, itemTitle, licenseLabel, useT } from "@/lib/i18n";
import { canPreview, PreviewFrame } from "./PreviewFrame";
import { CopyButton } from "./CopyButton";

type Props = {
  item: Item;
  onClose: () => void;
  carousel?: { index: number; total: number; move: (delta: number) => void };
};

export function QuickPeekModal({ item, onClose, carousel }: Props) {
  const { lang, t } = useT();
  const { source, allCode, payloadFailed, retry } = useItemSource(item);
  const [reloadKey, setReloadKey] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  // Close while the dialog is still connected so keyboard focus returns to its trigger.
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  const { primary } = itemTitle(item, lang);

  return (
    <dialog className="peek-dialog" ref={dialog} aria-labelledby="peek-name"
      onCancel={onClose} onClick={(e) => { if (e.currentTarget === e.target) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") carousel?.move(-1);
        if (e.key === "ArrowRight") carousel?.move(1);
      }}>
      <div className="peek-surface modal-in">
        <div className="peek-header">
          <div className="min-w-0">
            <h2 id="peek-name" aria-live="polite" className="truncate">{primary}</h2>
            <p className="truncate">
              {item.sourceName} · {categoryLabel(item.category, lang)} · {licenseLabel(item.license, lang)}
            </p>
          </div>
          {carousel && (
            <div className="peek-pager">
              <button type="button" onClick={() => carousel.move(-1)} aria-label={t.previous}><ChevronLeft size={18} /></button>
              <span>{carousel.index + 1} / {carousel.total}</span>
              <button type="button" onClick={() => carousel.move(1)} aria-label={t.next}><ChevronRight size={18} /></button>
            </div>
          )}
          <button type="button" aria-label={t.close} onClick={onClose} className="peek-close"><X size={19} /></button>
        </div>
        <div className="peek-body">
          <PreviewFrame key={item.id} item={item} interactive height={460} reloadKey={reloadKey} />
          <p>{lang === "en" && source?.hintEn ? source.hintEn : itemDescription(item, lang)}</p>
          {payloadFailed && (
            <div role="status" className="mt-2 text-sm">
              {t.payloadFailed} <button type="button" className="text-action" onClick={retry}>{t.retry}</button>
            </div>
          )}
        </div>
        <div className="peek-actions">
          {canPreview(item) && <button type="button" onClick={() => setReloadKey((k) => k + 1)} className="dock-btn" aria-label={t.replay}>
            <RotateCcw size={14} /><span>{t.replay}</span>
          </button>}
          {allCode && <CopyButton text={allCode} />}
          <Link to={`/item/${item.id}`} onClick={onClose} className="primary-action">
            {t.detailAndSource}<ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
