import { Link, NavLink } from "react-router";
import { BookOpen, Globe, Search } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useT } from "@/lib/i18n";
import { TactileThemeSwitch } from "./TactileThemeSwitch";

const mac = /Mac|iPhone|iPad/.test(navigator.platform);

export function Header() {
  const [theme, setTheme] = useTheme();
  const { lang, setLang, t } = useT();
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link to="/" className="brand">
          <img src="./favicon.svg" alt="" width="33" height="33" />
          {t.brand}
        </Link>
        <nav className="site-nav" aria-label={t.navigation}>
          <NavLink to="/" end>{t.navGallery}</NavLink>
          <NavLink to="/licenses" aria-label={t.navLicenses} title={t.navLicenses}>
            <BookOpen size={18} aria-hidden />
            <span>{t.navLicenses}</span>
          </NavLink>
        </nav>
        <div className="site-tools">
          <button
            type="button"
            className="quick-search"
            onClick={() => window.dispatchEvent(new Event("yuanji-palette"))}
            aria-label={t.quickSearch}
            aria-keyshortcuts="Meta+k Control+k"
          >
            <Search size={16} aria-hidden />
            <span>{t.quickSearch}</span>
            <kbd>{mac ? "⌘ K" : "Ctrl K"}</kbd>
          </button>
          <button
            type="button"
            data-lang-toggle
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="lang-toggle"
            title={t.switchLangTip}
            aria-label={t.switchLangTip}
          >
            <Globe size={17} strokeWidth={1.7} aria-hidden />
            <span>{lang === "zh" ? "EN" : "ZH"}</span>
          </button>
          <TactileThemeSwitch compact theme={theme} onThemeChange={setTheme} />
        </div>
      </div>
    </header>
  );
}
