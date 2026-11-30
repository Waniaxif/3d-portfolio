import type { ReactNode } from "react";

/** Width-limited column used by pages that have more than a headline. */
export function Content({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 flex max-w-[min(560px,52vw)] flex-col group-data-[side=right]/scene:items-end max-md:max-w-full">
      {children}
    </div>
  );
}
