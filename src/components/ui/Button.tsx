import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const base =
  "mt-6 inline-block self-start cursor-pointer rounded-full border border-fg px-[22px] py-3 text-[13px] uppercase tracking-[.12em] transition-colors hover:bg-fg hover:text-bg group-data-[side=right]/scene:self-end";

export function Button({
  children,
  href,
  onClick,
  className = "",
}: ButtonProps) {
  if (href) {
    return (
      <a href={href} className={`${base} ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
