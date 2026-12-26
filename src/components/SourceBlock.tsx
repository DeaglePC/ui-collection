import { Link } from "react-router";
import type { Item } from "@/data/types";
import { authorName, licenseFullLabel, useT } from "@/lib/i18n";

export function SourceBlock({
  item,
  originalUrl,
  prominent = false,
}: {
  item: Item;
  originalUrl?: string;
  prominent?: boolean;
}) {
  const { lang, t } = useT();
  const url = originalUrl || item.originalUrl || item.sourceUrl;
  return (
    <aside
      className={`rounded-2xl border ${
        item.kind === "link"
          ? "border-dashed border-[var(--color-line-strong)] bg-[var(--color-panel)]"
          : "panel"
      } ${prominent ? "p-5" : "p-4"}`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[10.5px] font-mono tracking-[0.16em] uppercase text-[var(--color-accent)]">
          {t.provenanceTitle}
        </span>
        <Link
          to={`/?src=${encodeURIComponent(item.sourceId)}`}
          className="text-[11.5px] text-[var(--color-mute)] hover:text-[var(--color-ink)] transition-colors"
        >
          {t.sameSource}
        </Link>
      </div>
      <h3 className="text-[17px] font-medium text-[var(--color-ink)] mb-3.5">{item.sourceName}</h3>
      <dl className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-2 text-[13px]">
        <dt className="text-[var(--color-dim)]">{t.author}</dt>
        <dd className="text-[var(--color-ink-2)]">{authorName(item.author, lang) || "—"}</dd>
        <dt className="text-[var(--color-dim)]">{t.license}</dt>
        <dd>
          {item.licenseUrl ? (
            <a
              href={item.licenseUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-accent)] underline decoration-[var(--color-line-strong)] underline-offset-3 hover:decoration-[var(--color-accent)]"
            >
              {licenseFullLabel(item.license, lang)}
            </a>
          ) : (
            licenseFullLabel(item.license, lang)
          )}
        </dd>
        {item.copyright ? (
          <>
            <dt className="text-[var(--color-dim)]">{t.copyright}</dt>
            <dd className="text-[12px] text-[var(--color-mute)] leading-relaxed">{item.copyright}</dd>
          </>
        ) : null}
        <dt className="text-[var(--color-dim)]">{t.originalPage}</dt>
        <dd>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--color-ink-2)] underline decoration-[var(--color-line-strong)] underline-offset-3 break-all hover:text-[var(--color-ink)] hover:decoration-[var(--color-accent)]"
          >
            {url}
          </a>
        </dd>
        {item.repo ? (
          <>
            <dt className="text-[var(--color-dim)]">{t.repo}</dt>
            <dd>
              <a
                href={item.repo}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-ink-2)] underline decoration-[var(--color-line-strong)] underline-offset-3 break-all hover:text-[var(--color-ink)] hover:decoration-[var(--color-accent)]"
              >
                {item.repo}
              </a>
            </dd>
          </>
        ) : null}
      </dl>
      {item.kind === "link" ? (
        <p className="mt-4 rounded-xl border border-dashed border-[var(--color-line-strong)] bg-[var(--color-panel-2)] p-3 text-[12.5px] leading-relaxed text-[var(--color-ink-2)]">
          {t.linkOnlyNotice}
        </p>
      ) : null}
    </aside>
  );
}
