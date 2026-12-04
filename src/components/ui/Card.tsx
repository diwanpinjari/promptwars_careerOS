import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export function Card({
  elevated = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl border border-zinc-800 ${
        elevated ? "bg-zinc-900/80" : "bg-zinc-900/50"
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
