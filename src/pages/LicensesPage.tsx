import { Link } from "react-router";
import { catalogStats, sources } from "@/data/catalog";
import { licenseFullLabel, useT } from "@/lib/i18n";

export default function LicensesPage() {
  const { lang, t } = useT();
  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-6 py-10 pb-24">
      <header className="mb-10 max-w-3xl">
        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-accent)] mb-3">
          Attribution & Open Source Provenance
        </p>
        <h1 className="display text-4xl sm:text-5xl text-[var(--color-ink)] mb-4">{t.navLicenses}</h1>
        <p className="text-[15px] text-[var(--color-ink-2)] leading-relaxed mb-3">{t.licensesIntro}</p>
        <p className="text-[13px] text-[var(--color-mute)]">
          {t.licensesArchiveNotePre}{" "}
          <code className="rounded bg-[var(--color-panel-2)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--color-ink)]">
            THIRD_PARTY_NOTICES.md
          </code>{" "}
          {t.licensesArchiveNoteMid}{" "}
          <code className="rounded bg-[var(--color-panel-2)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--color-ink)]">
            LICENSES/
          </code>{" "}
          {t.licensesArchiveNotePost}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sources.map((s) => {
          const nCode = catalogStats.sourceCodeCounts[s.id] ?? 0;
          const nLink = catalogStats.sourceLinkCounts[s.id] ?? 0;
          return (
            <article key={s.id} className="panel flex flex-col p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-3.5">
                <div>
                  <h2 className="text-[18px] font-medium text-[var(--color-ink)]">{s.name}</h2>
                  <p className="text-[12px] text-[var(--color-dim)] mt-0.5">{s.author}</p>
                </div>
                <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-panel-2)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-ink-2)]">
                  {nCode > 0 ? t.sourceCountCode(nCode) : ""}
                  {nCode > 0 && nLink > 0 ? " · " : ""}
                  {nLink > 0 ? t.sourceCountLink(nLink) : ""}
                </span>
              </div>

              <dl className="grid grid-cols-[4rem_1fr] gap-x-3 gap-y-1.5 text-[12.5px] mb-4">
                <dt className="text-[var(--color-dim)]">{t.site}</dt>
                <dd className="truncate">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--color-ink-2)] underline decoration-[var(--color-line-strong)] underline-offset-2 hover:text-[var(--color-ink)]"
                  >
                    {s.url}
                  </a>
                </dd>
                {s.repo ? (
                  <>
                    <dt className="text-[var(--color-dim)]">{t.repo}</dt>
                    <dd className="truncate">
                      <a
                        href={s.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-ink-2)] underline decoration-[var(--color-line-strong)] underline-offset-2 hover:text-[var(--color-ink)]"
                      >
                        {s.repo}
                      </a>
                    </dd>
                  </>
                ) : null}
                <dt className="text-[var(--color-dim)]">{t.license}</dt>
                <dd>
                  {s.licenseUrl ? (
                    <a
                      href={s.licenseUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--color-accent)] underline decoration-[var(--color-line-strong)] underline-offset-2 hover:decoration-[var(--color-accent)]"
                    >
                      {licenseFullLabel(s.license, lang)}
                    </a>
                  ) : (
                    licenseFullLabel(s.license, lang)
                  )}
                </dd>
              </dl>

              {lang === "zh" ? (
                <div className="space-y-1.5 text-[12.5px] leading-relaxed text-[var(--color-ink-2)]/90 flex-1">
                  <p>
                    <span className="text-[var(--color-dim)]">{t.included}：</span>
                    {s.included}
                  </p>
                  <p>
                    <span className="text-[var(--color-dim)]">{t.excluded}：</span>
                    {s.excluded}
                  </p>
                  <p>
                    <span className="text-[var(--color-dim)]">{t.basis}：</span>
                    {s.why}
                  </p>
                </div>
              ) : (
                <p className="text-[12.5px] leading-relaxed text-[var(--color-ink-2)]/90 flex-1">
                  {nCode > 0
                    ? `Mirrors ${nCode} verified open-source exhibits under ${licenseFullLabel(s.license, "en")} with original attribution and copyright notices preserved.`
                    : `Indexed as link-only (${nLink} ${nLink === 1 ? "entry" : "entries"}) because redistribution terms are not a standard open-source license.`}
                </p>
              )}

              <div className="mt-4 pt-3.5 border-t border-[var(--color-line)] flex justify-end">
                <Link
                  to={`/?src=${encodeURIComponent(s.id)}`}
                  className="dock-btn !h-7 !px-3 text-[11.5px]"
                >
                  {t.browseSourceItems}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
