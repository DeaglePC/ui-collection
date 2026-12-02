const n=[{path:"components/ui/tactile-otp-input.tsx",language:"tsx",content:`"use client";

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Transition,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface TactileOtpInputProps {
  /** Number of digits in the OTP field (default: 4) */
  length?: number;
  /** Initial preset values for live showcase display (default: ["3", "8", "1", ""]) */
  initialValues?: string[];
  /** Callback fired when all slots are populated */
  onComplete?: (code: string) => void;
  /** Additional container styling */
  className?: string;
}

const DEFAULT_INITIAL = ["3", "8", "1", ""];

export function TactileOtpInput({
  length = 4,
  initialValues = DEFAULT_INITIAL,
  onComplete,
  className,
}: TactileOtpInputProps) {
  const [values, setValues] = React.useState<string[]>(() => {
    if (initialValues && initialValues.length === length) {
      return [...initialValues];
    }
    return Array(length).fill("");
  });

  // Start with focus on Slot 4 (index 3)
  const [activeIndex, setActiveIndex] = React.useState(() => {
    const firstEmpty = initialValues.findIndex((v) => !v);
    return firstEmpty === -1 ? length - 1 : firstEmpty;
  });

  const [isFocused, setIsFocused] = React.useState(true);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const lensTransition: Transition = {
    type: "spring",
    stiffness: shouldReduceMotion ? 1000 : 520,
    damping: shouldReduceMotion ? 100 : 38,
    mass: 0.7,
  };

  const tumblerTransition: Transition = {
    type: "spring",
    stiffness: shouldReduceMotion ? 1000 : 520,
    damping: shouldReduceMotion ? 100 : 38,
    mass: 0.7,
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chars = e.target.value.replace(/\\D/g, "").slice(0, length).split("");
    const padded = Array(length)
      .fill("")
      .map((_, i) => chars[i] || "");

    setValues(padded);

    const nextIndex = Math.min(chars.length, length - 1);
    setActiveIndex(nextIndex);

    if (chars.length === length) {
      onComplete?.(chars.join(""));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const currentLen = values.filter(Boolean).length;
      setActiveIndex((prev) => Math.min(currentLen, Math.min(length - 1, prev + 1)));
    }
  };

  const handleSlotClick = (index: number) => {
    const currentLen = values.filter(Boolean).length;
    const target = Math.min(index, currentLen);
    setActiveIndex(target);
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.setSelectionRange(target, target);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "relative flex items-center justify-center gap-2.5 cursor-text select-none",
        className
      )}
    >
      {/* Invisible Native Input for Full Keyboard & Mobile Soft-Keyboard Support */}
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        maxLength={length}
        value={values.join("")}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-text z-30"
        aria-label="Verification PIN code"
      />

      {/* ── 4 Clean, High-Contrast Slot Squircles ── */}
      {values.map((digit, index) => {
        const isActive = isFocused && activeIndex === index;
        const isFilled = Boolean(digit);

        return (
          <div
            key={index}
            onClick={() => handleSlotClick(index)}
            className={cn(
              "w-11 h-[52px] rounded-xl flex items-center justify-center relative overflow-hidden transition-all duration-150",
              isFilled
                ? "bg-[#202020] border border-[#444444] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                : isActive
                ? "bg-[#141414] border border-[#2e2e2e]"
                : "bg-[#101010] border border-[#222222]"
            )}
          >
            {/* Numeral Display */}
            <AnimatePresence mode="popLayout" initial={false}>
              {digit && (
                <motion.span
                  key={\`digit-\${digit}\`}
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { y: 8, opacity: 0 }
                  }
                  transition={tumblerTransition}
                  className="font-mono text-xl font-semibold text-white select-none tabular-nums"
                >
                  {digit}
                </motion.span>
              )}
            </AnimatePresence>

            {/* ── Active Floating Lens Focus Ring ── */}
            {isActive && (
              <motion.div
                layoutId="floating-otp-lens"
                transition={{
                  layout: lensTransition,
                  borderColor: { duration: 0.15 },
                }}
                className="absolute inset-0 rounded-xl border-2 border-white shadow-sm pointer-events-none z-20 flex items-center justify-center"
              >
                {/* Blinking Vertical Cursor Bar in Active Empty Slot */}
                {!digit && (
                  <div className="w-0.5 h-5 bg-white rounded-full animate-pulse" />
                )}
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}
`},{path:"lib/utils.ts",language:"ts",content:`import { clsx, type ClassValue } from "clsx";
import type { PrismTheme } from "prism-react-renderer";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes cleanly resolving any conflicts.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Converts a 3-digit or 6-digit hex string and an alpha channel [0, 1] into an rgba string.
 */
function hexToRgba(hex: string, alpha: number): string {
  const cleanHex = hex.replace("#", "").trim();
  const fullHex =
    cleanHex.length === 3
      ? cleanHex
          .split("")
          .map((c) => c + c)
          .join("")
      : cleanHex;

  const num = parseInt(fullHex, 16);
  if (Number.isNaN(num)) {
    return \`rgba(255, 255, 255, \${alpha})\`;
  }

  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;

  return \`rgba(\${r}, \${g}, \${b}, \${alpha})\`;
}

/**
 * Returns a PrismTheme object for prism-react-renderer using 4 luminance/opacity
 * shades of the provided accentHex, paired with #F5F5F7 identifiers and #52555A comments.
 */
export function createSingleAccentTheme(accentHex: string): PrismTheme {
  const shade1 = hexToRgba(accentHex, 1.0);
  const shade2 = hexToRgba(accentHex, 0.78);
  const shade3 = hexToRgba(accentHex, 0.58);
  const shade4 = hexToRgba(accentHex, 0.38);

  return {
    plain: {
      color: "#F5F5F7",
      backgroundColor: "transparent",
    },
    styles: [
      {
        types: ["comment", "prolog", "doctype", "cdata"],
        style: {
          color: "#52555A",
        },
      },
      {
        types: ["variable", "property", "identifier"],
        style: {
          color: "#F5F5F7",
        },
      },
      {
        types: ["keyword", "operator", "tag", "selector", "important", "atrule"],
        style: {
          color: shade1,
        },
      },
      {
        types: ["function", "class-name", "attr-name", "module"],
        style: {
          color: shade2,
        },
      },
      {
        types: ["string", "char", "attr-value", "regex"],
        style: {
          color: shade3,
        },
      },
      {
        types: ["number", "boolean", "constant", "symbol", "builtin", "entity"],
        style: {
          color: shade4,
        },
      },
      {
        types: ["punctuation"],
        style: {
          color: "#8E9299",
        },
      },
    ],
  };
}
`}],e="",t={files:n,prompt:e};export{t as default,n as files,e as prompt};
