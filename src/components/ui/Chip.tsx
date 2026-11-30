import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-[13px]">
      {children}
    </span>
  );
}
