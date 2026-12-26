import { useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { catalogStats, categories, licenseOptions, sourceOptions } from "@/data/catalog";
import { categoryLabel, licenseLabel, useT } from "@/lib/i18n";
import type { PreviewModeFilter } from "@/lib/search";

type Patch = (changes: Record<string, string>) => void;

export function CategoryMenu({ category, patch }: { category: string; patch: Patch }) {
  const { lang, t } = useT();
  return (
    <div className="filter-menu category-menu modal-in" id="categories-popover">
      <div className="filter-heading">{t.categories}</div>
      <div className="option-list">
        {categories.map((name) => (
          <button
            type="button" key={name} aria-pressed={category === name}
            onClick={() => patch({ cat: category === name ? "" : name })}
          >
            <span>{categoryLabel(name, lang)}</span>
            <small>{catalogStats.categoryCounts[name]}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

export function FilterMenu({
  license, source, mode, patch, reset,
}: { license: string; source: string; mode: PreviewModeFilter; patch: Patch; reset: () => void }) {
  const { lang, t } = useT();
  const [term, setTerm] = useState("");
  const query = term.trim().toLowerCase();
  const sources = sourceOptions.filter((s) => !query || s.name.toLowerCase().includes(query) || s.id.includes(query));
  return (
    <div className="filter-menu filters-popover modal-in" id="filters-popover">
      <div className="filter-heading">
        {t.filtersHeading}
        <button className="text-action" type="button" onClick={reset}>{t.resetAll}</button>
      </div>
      <div className="filter-controls">
        <button className="check-filter" type="button" aria-pressed={mode === "live"} title={t.liveOnlyTip}
          onClick={() => patch({ mode: mode === "live" ? "" : "live" })}>
          <span>{mode === "live" && <Check size={13} />}</span>{t.liveOnly}
        </button>
        <label>
          <select aria-label={t.allLicenses} value={license} onChange={(event) => patch({ lic: event.target.value })}>
            <option value="">{t.allLicenses}</option>
            {licenseOptions.map((lic) => <option value={lic} key={lic}>{licenseLabel(lic, lang)}</option>)}
          </select>
          <ChevronDown aria-hidden size={14} />
        </label>
      </div>
      <div className="filter-heading">
        {t.sources} · {catalogStats.sourceCount}
        {source && <button type="button" className="text-action" onClick={() => patch({ src: "" })}>{t.allSources}</button>}
      </div>
      <label className="catalog-input source-input">
        <Search size={15} aria-hidden />
        <input type="search" value={term} onChange={(event) => setTerm(event.target.value)}
          placeholder={t.filterSourcesPlaceholder} aria-label={t.filterSourcesPlaceholder} />
      </label>
      <div className="option-list source-options">
        {sources.map((opt) => (
          <button key={opt.id} type="button" aria-pressed={source === opt.id}
            onClick={() => patch({ src: source === opt.id ? "" : opt.id })}>
            <span>{opt.name}</span>
            <small>{opt.count}</small>
          </button>
        ))}
        {!sources.length && <p>{t.filterEmpty}</p>}
      </div>
    </div>
  );
}
