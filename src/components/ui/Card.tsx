import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "subtle" | "highlight" | "strong" | "opaque";
  hoverEffect?: boolean;
}

export function Card({
  children,
  variant = "default",
  hoverEffect = false,
  className = "",
  ...props
}: CardProps) {
  const variantClasses = {
    default: "glass-card",
    subtle: "glass-well",
    highlight: "glass-card-strong border-[#0071e3]/35",
    strong: "glass-card-strong",
    opaque: "glass-card-opaque",
  }[variant];

  const hoverClasses = hoverEffect ? "lg-hover-lift" : "";

  return (
    <div
      className={`p-6 sm:p-7 text-[#0d1220] min-w-0 ${variantClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
