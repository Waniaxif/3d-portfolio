import type { ReactNode } from "react";

interface TitleProps {
  children: ReactNode;
  /** lg = big hero headline, sm = headline for content-heavy pages */
  size?: "lg" | "sm";
}

export function Title({ children, size = "lg" }: TitleProps) {
  const sizeClass =
    size === "lg"
      ? "text-[clamp(40px,9vw,130px)]"
      : "text-[clamp(34px,6vw,84px)]";
  return (
    <h1 className={`font-bold leading-[.95] tracking-[-0.03em] ${sizeClass}`}>
      {children}
    </h1>
  );
}
