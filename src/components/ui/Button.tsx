import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "emerald";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  compact?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-600 hover:bg-indigo-500 text-white border border-transparent shadow-sm",
  secondary:
    "border border-zinc-700 hover:border-zinc-500 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-100",
  danger: "bg-rose-700 hover:bg-rose-600 text-white border border-transparent",
  ghost:
    "border border-transparent text-zinc-300 hover:text-white hover:bg-zinc-800/80",
  emerald:
    "bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-semibold border border-transparent",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      compact = false,
      className = "",
      type = "button",
      ...props
    },
    ref
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
          compact ? "px-3 py-2 min-h-[36px]" : "px-4 py-2 min-h-[44px]"
        } ${VARIANT_CLASSES[variant]} ${className}`}
        {...props}
      />
    );
  }
);
