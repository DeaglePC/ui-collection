import { useEffect, useRef, useState } from "react";
import { Check, Copy, CircleAlert } from "lucide-react";
import { useT } from "@/lib/i18n";

async function copyText(text: string, button: HTMLButtonElement) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Also support non-secure LAN previews and local file browsers.
    const field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;inset:0;opacity:0;pointer-events:none";
    (button.closest("dialog") ?? document.body).append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      button.focus({ preventScroll: true });
    }
  }
}

export function CopyButton({ text, label, className = "" }: {
  text: string;
  label?: string;
  className?: string;
}) {
  const { t } = useT();
  const [status, setStatus] = useState<"done" | "error" | null>(null);
  const generation = useRef(0);
  const timer = useRef(0);
  useEffect(() => {
    setStatus(null);
    return () => {
      generation.current++;
      window.clearTimeout(timer.current);
    };
  }, [text]);
  if (!text) return null;
  const Icon = status === "done" ? Check : status === "error" ? CircleAlert : Copy;
  return (
    <button
      type="button"
      className={`dock-btn h-8 px-3 text-[12px] ${status === "done" ? "text-[var(--color-emerald)]" : ""} ${className}`}
      onClick={async (event) => {
        const attempt = ++generation.current;
        window.clearTimeout(timer.current);
        const ok = await copyText(text, event.currentTarget);
        if (attempt !== generation.current) return;
        setStatus(ok ? "done" : "error");
        timer.current = window.setTimeout(() => setStatus(null), ok ? 1600 : 3200);
      }}
    >
      <Icon size={14} aria-hidden />
      <span aria-live="polite">{status === "done" ? t.copied : status === "error" ? t.copyError : label ?? t.copyCode}</span>
    </button>
  );
}
