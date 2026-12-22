import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "outline" | "ink";
  className?: string;
  size?: "sm" | "md";
}

/**
 * Badge étiquette PROJEKTA
 * Conforme à la signature du logo : majuscules espacées, bordure fine 1px, fond feutré.
 */
export function Badge({
  children,
  variant = "primary",
  className,
  size = "md",
}: BadgeProps) {
  const variantStyles = {
    primary: "bg-primary-100 text-primary-900 border-primary/50",
    secondary: "bg-secondary-100 text-secondary-900 border-secondary/50",
    accent: "bg-surface-subtle text-ink border-ink/25",
    outline: "bg-white text-ink border-ink/35",
    ink: "bg-ink text-white border-transparent",
  };

  const sizeStyles = {
    sm: "tagline-label text-[13px] font-extrabold px-4 py-1.5",
    md: "tagline-label text-sm font-extrabold px-5 py-2",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border-2 shadow-soft transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
}
