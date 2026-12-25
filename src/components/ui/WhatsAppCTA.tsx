import React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/siteConfig";

interface WhatsAppCTAProps {
  message?: string;
  label?: string;
  variant?: "primary" | "pill" | "banner" | "accent";
  size?: "sm" | "md" | "lg";
  className?: string;
  source?: string;
}

export function WhatsAppCTA({
  message,
  label = "Chat on WhatsApp",
  variant = "primary",
  size = "md",
  className = "",
  source,
}: WhatsAppCTAProps) {
  const text = message || siteConfig.whatsappPrefill;
  const encodedText = encodeURIComponent(source ? `${text} (Ref: ${source})` : text);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodedText}`;

  const sizeClasses = {
    sm: "px-4 py-2 text-[0.78rem] gap-1.5 min-h-[38px]",
    md: "px-5 py-2.5 text-[0.86rem] gap-2 min-h-[44px]",
    lg: "px-6 py-3 text-[0.92rem] gap-2.5 min-h-[48px]",
  }[size];

  const surfaceClass =
    variant === "accent"
      ? "glass-pill-accent text-white"
      : variant === "pill"
      ? "glass-pill-white text-[#0d1220]"
      : "glass-pill-dark text-white";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Direct WhatsApp chat with Aryan"
      className={`lg-tap inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap ${surfaceClass} ${sizeClasses} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
