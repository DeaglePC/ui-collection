import { Link, NavLink, useLocation } from "react-router";
import { catalogStats } from "@/data/catalog";
import { useTheme } from "@/lib/theme";
import { useT } from "@/lib/i18n";
import { TactileThemeSwitch } from "@/components/TactileThemeSwitch";

const mac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export function Header() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useTheme();
  const { lang, setLang, t } = useT();
  const isDark = theme === "dark";

  return (
    <header className="site-header">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 h-full flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-3 min-w-0 group">
          <span
            aria-hidden="true"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--color-line-strong)] transition-transform duration-300 group-hover:scale-105"
            style={{
              background: "linear-gradient(180deg, var(--color-control-top), var(--color-control))",
              boxShadow: "inset 0 1px 0 var(--color-specular)",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1.2" fill={isDark ? "#F5F5F7" : "#1C1917"} />
              <rect x="9" y="2" width="5" height="5" rx="2.5" stroke={isDark ? "#F5F5F7" : "#1C1917"} strokeOpacity="0.45" strokeWidth="1.3" />
              <rect x="2" y="9" width="5" height="5" rx="2.5" stroke={isDark ? "#F5F5F7" : "#1C1917"} strokeOpacity="0.45" strokeWidth="1.3" />
              <rect x="9" y="9" width="5" height="5" rx="1.2" fill={isDark ? "#818CF8" : "#F59E0B"} />
            </svg>
          </span>
          <span className="flex items-baseline gap-2.5 min-w-0">
            <span className="display text-[23px] leading-none text-[var(--color-ink)]">{t.brand}</span>
            <span className="hidden lg:inline text-[11.5px] tracking-[0.04em] text-[var(--color-dim)] truncate">
              {t.headerSub(catalogStats.total)}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            className="dock-btn !h-8 !px-2.5 sm:!px-3 text-[12px]"
            onClick={() => window.dispatchEvent(new Event("yuanji-palette"))}
            aria-label={t.quickSearch}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true" className="text-[var(--color-mute)]">
              <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10.4 10.4 13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="hidden md:inline text-[var(--color-mute)]">{t.quickSearch}</span>
            <kbd className="kbd hidden sm:inline">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>

          <nav className="hidden sm:flex items-center gap-0.5 rounded-full border border-[var(--color-line)] bg-[var(--color-well)] p-0.5 text-[12.5px]">
            <NavLink
              to="/"
              end
              className={() =>
                `px-3 py-1 rounded-full transition-all ${
                  pathname === "/"
                    ? "bg-[var(--color-cta-bg)] !text-[var(--color-cta-ink)] font-medium shadow-sm"
                    : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                }`
              }
            >
              {t.navGallery}
            </NavLink>
            <NavLink
              to="/licenses"
              className={({ isActive }) =>
                `px-3 py-1 rounded-full transition-all ${
                  isActive
                    ? "bg-[var(--color-cta-bg)] !text-[var(--color-cta-ink)] font-medium shadow-sm"
                    : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                }`
              }
            >
              {t.navLicenses}
            </NavLink>
          </nav>

          {/* Compact Language Switcher (auto-follows system language by default) */}
          <button
            type="button"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="dock-btn !h-8 !px-2.5 font-mono text-[11.5px]"
            title={t.switchLangTip}
            aria-label={t.switchLangTip}
          >
            <span className={lang === "zh" ? "text-[var(--color-ink)] font-medium" : "text-[var(--color-dim)]"}>中</span>
            <span className="text-[var(--color-dim)]">/</span>
            <span className={lang === "en" ? "text-[var(--color-ink)] font-medium" : "text-[var(--color-dim)]"}>EN</span>
          </button>

          {/* Peel UI Tactile Hardware Theme Switch */}
          <TactileThemeSwitch theme={theme} onThemeChange={setTheme} />
        </div>
      </div>
    </header>
  );
}
