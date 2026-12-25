import { useState } from "react";
import { useT } from "@/lib/i18n";

export function CopyButton({
  text,
  label,
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const { t } = useT();
  const [done, setDone] = useState(false);
  if (!text) return null;
  const shownLabel = label ?? t.copyCode;
  return (
    <button
      type="button"
      className={`dock-btn !h-8 !px-3 text-[12px] ${done ? "!border-[var(--color-emerald)]/60 !text-[var(--color-emerald)]" : ""} ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        } catch {
          setDone(false);
        }
      }}
    >
      {done ? (
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.5 6.5 11.5 12.8 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="opacity-75">
          <rect x="5.5" y="5.5" width="7.5" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3.5A1.5 1.5 0 0 1 3 2h5.5A1.5 1.5 0 0 1 10 3.5V4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
      <span>{done ? t.copied : shownLabel}</span>
    </button>
  );
}
