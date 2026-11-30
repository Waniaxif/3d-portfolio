import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-line bg-white/5 p-4 text-left backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}
