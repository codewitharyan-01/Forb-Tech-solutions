import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "turmeric" | "indigo" | "success" | "neutral" | "outline" | "blue" | "amber" | "rose";
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

export function Badge({
  children,
  variant = "neutral",
  size = "md",
  className = "",
  icon,
}: BadgeProps) {
  const sizeClasses = {
    sm: "px-2.5 py-1 text-[0.7rem]",
    md: "px-3 py-1 text-[0.75rem]",
  }[size];

  const variantClasses = {
    neutral: "bg-white/75 text-[#374157] border border-white/90",
    indigo: "bg-[#5e5ce6]/11 text-[#4644c9] border border-[#5e5ce6]/20",
    turmeric: "bg-[#0071e3]/11 text-[#0058b3] border border-[#0071e3]/20",
    blue: "bg-[#0071e3]/11 text-[#0058b3] border border-[#0071e3]/20",
    success: "bg-[#0fa37c]/11 text-[#0b7a5d] border border-[#0fa37c]/20",
    amber: "bg-[#d97706]/11 text-[#a85503] border border-[#d97706]/20",
    rose: "bg-[#e11d48]/11 text-[#be123c] border border-[#e11d48]/20",
    outline: "bg-transparent text-[#374157] border border-[#0d1220]/15",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold tracking-[0.01em] select-none whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}
