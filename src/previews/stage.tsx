import type { ReactNode } from "react";

export function Stage({
  children,
  className = "",
  pad = true,
}: {
  children: ReactNode;
  className?: string;
  pad?: boolean;
}) {
  return (
    <div
      className={`h-full w-full flex items-center justify-center ${pad ? "demo-padding" : ""} ${className}`}
      style={{
        color: "#f6f7f9",
        colorScheme: "dark",
        background:
          "radial-gradient(80% 70% at 50% 0%, #14161c 0%, #060709 70%)",
      }}
    >
      {children}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-center text-xs text-[#8f877c]">{children}</p>;
}
