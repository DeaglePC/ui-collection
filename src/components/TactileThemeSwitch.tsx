/* Adapted from Peel UI TactileThemeSwitch · MIT License · Copyright (c) 2026 Sumit Singh (@killersumit)
 * https://peel-ui.vercel.app/ · https://github.com/Killersumit/peel-ui
 * Implemented with pure CSS critically-damped springs to keep the homepage bundle featherweight.
 */
import { useT } from "@/lib/i18n";
import type { KeyboardEvent } from "react";
import type { ThemeMode } from "@/lib/theme";

export function TactileThemeSwitch({
  theme,
  onThemeChange,
  compact = false,
}: {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  compact?: boolean;
}) {
  const { t } = useT();
  const isDark = theme === "dark";

  const toggle = () => onThemeChange(isDark ? "light" : "dark");

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onThemeChange("light");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onThemeChange("dark");
    }
  };

  return (
    <div
      role="switch"
      tabIndex={0}
      aria-label={t.themeToggle}
      title={isDark ? t.lightTheme : t.darkTheme}
      aria-checked={isDark}
      onKeyDown={handleKeyDown}
      onClick={toggle}
      className={`tactile-switch ${isDark ? "is-dark" : "is-light"} ${compact ? "is-compact" : ""}`}
    >
      {/* Sliding Raised Hardware Thumb */}
      <span className="tactile-switch-thumb" aria-hidden="true">
        <span className="tactile-switch-led" />
      </span>

      {/* Detent 1: Light */}
      <button
        type="button"
        tabIndex={-1}
        onClick={(e) => {
          e.stopPropagation();
          onThemeChange("light");
        }}
        className={`tactile-switch-btn ${!isDark ? "is-active" : ""}`}
      >
        <span className="tactile-icon-sun" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="overflow-visible">
            <circle cx="8" cy="8" r="3.2" fill={!isDark ? "#F59E0B" : "#555961"} />
            <g
              className="tactile-sun-rays"
              stroke={!isDark ? "#F59E0B" : "#555961"}
              strokeWidth="1.4"
              strokeLinecap="round"
            >
              <line x1="8" y1="1.5" x2="8" y2="3.2" />
              <line x1="8" y1="12.8" x2="8" y2="14.5" />
              <line x1="1.5" y1="8" x2="3.2" y2="8" />
              <line x1="12.8" y1="8" x2="14.5" y2="8" />
              <line x1="3.4" y1="3.4" x2="4.6" y2="4.6" />
              <line x1="11.4" y1="11.4" x2="12.6" y2="12.6" />
              <line x1="3.4" y1="12.6" x2="4.6" y2="11.4" />
              <line x1="11.4" y1="4.6" x2="12.6" y2="3.4" />
            </g>
          </svg>
        </span>
        <span className={compact ? "sr-only" : "hidden sm:inline"}>{t.lightTheme}</span>
      </button>

      {/* Detent 2: Dark */}
      <button
        type="button"
        tabIndex={-1}
        onClick={(e) => {
          e.stopPropagation();
          onThemeChange("dark");
        }}
        className={`tactile-switch-btn ${isDark ? "is-active" : ""}`}
      >
        <span className="tactile-icon-moon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="overflow-visible">
            <path
              d="M13.2 9.4C12.8 12.3 10.3 14.5 7.3 14.5C3.8 14.5 1 11.7 1 8.2C1 5.2 3.2 2.7 6.1 2.3C5.7 3.3 5.5 4.4 5.5 5.5C5.5 9.4 8.6 12.5 12.5 12.5C12.7 12.5 13 12.5 13.2 12.4V9.4Z"
              fill={isDark ? "#818CF8" : "#8C857B"}
            />
            <path
              className="tactile-star-1"
              d="M12.5 2L13 3.5L14.5 4L13 4.5L12.5 6L12 4.5L10.5 4L12 3.5L12.5 2Z"
              fill="#A5B4FC"
            />
            <path
              className="tactile-star-2"
              d="M13.5 8L13.8 8.8L14.6 9.1L13.8 9.4L13.5 10.2L13.2 9.4L12.4 9.1L13.2 8.8L13.5 8Z"
              fill="#A5B4FC"
            />
          </svg>
        </span>
        <span className={compact ? "sr-only" : "hidden sm:inline"}>{t.darkTheme}</span>
      </button>
    </div>
  );
}
