import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "blue" | "secondary" | "ghost" | "link" | "whatsapp" | "outline" | "turmeric";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  isExternal = false,
  icon,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "lg-tap inline-flex items-center justify-center font-semibold rounded-full cursor-pointer text-center select-none disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";

  const sizeClasses = {
    sm: "px-4 py-2 text-[0.78rem] gap-1.5 min-h-[38px]",
    md: "px-5 py-2.5 text-[0.86rem] gap-2 min-h-[42px]",
    lg: "px-6 py-3 text-[0.92rem] gap-2.5 min-h-[48px]",
  }[size];

  const variantClasses = {
    primary: "glass-pill-dark text-white",
    blue: "glass-pill-accent text-white",
    turmeric: "glass-pill-accent text-white",
    whatsapp: "glass-pill-accent text-white",
    secondary: "glass-pill-white text-[#0d1220]",
    ghost: "bg-transparent text-[#0d1220] hover:bg-white/60",
    outline: "bg-white/55 text-[#0d1220] border border-white/90 hover:bg-white/80",
    link: "bg-transparent text-[#0071e3] hover:text-[#0058b3] hover:underline p-0 min-h-0 inline-flex items-center gap-1 underline-offset-[3px]",
  }[variant];

  const combinedClasses = `${baseClasses} ${variant === "link" ? "" : sizeClasses} ${variantClasses} ${className}`;

  if (href) {
    if (
      isExternal ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("https://wa.me")
    ) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={combinedClasses}
        >
          {icon || (variant === "whatsapp" && <MessageCircle className="w-4 h-4 shrink-0" />)}
          <span>{children}</span>
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {icon}
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {icon || (variant === "whatsapp" && <MessageCircle className="w-4 h-4 shrink-0" />)}
      <span>{children}</span>
    </button>
  );
}
