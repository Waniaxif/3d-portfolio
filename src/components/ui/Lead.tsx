import type { ReactNode } from "react";

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 max-w-[480px] text-[clamp(14px,1.5vw,18px)] leading-normal text-mute">
      {children}
    </p>
  );
}
