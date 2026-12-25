import React from "react";
import { TextReveal } from "@/components/ui/TextReveal";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subhead?: string;
  align?: "left" | "center";
  accentColor?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subhead,
  align = "left",
  accentColor,
  rightSlot,
  className = "",
}: SectionHeaderProps) {
  if (rightSlot) {
    return (
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-3 mb-3.5 md:mb-4 ${className}`}
      >
        <div className="max-w-2xl min-w-0">
          {eyebrow && (
            <span
              className="lg-kicker mb-2 select-none"
              style={accentColor ? { color: accentColor } : undefined}
            >
              {eyebrow}
            </span>
          )}
          <TextReveal text={title} as="h2" className="lg-section-title" />
          {subhead && (
            <p className="mt-2.5 text-[0.95rem] text-[#374157] leading-[1.58] max-w-[60ch]">
              {subhead}
            </p>
          )}
        </div>
        <div className="shrink-0">{rightSlot}</div>
      </div>
    );
  }

  const alignClasses =
    align === "center"
      ? "text-center items-center mx-auto"
      : "text-left items-start";

  return (
    <div className={`flex flex-col mb-3.5 md:mb-4 max-w-2xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span
          className="lg-kicker mb-2 select-none"
          style={accentColor ? { color: accentColor } : undefined}
        >
          {eyebrow}
        </span>
      )}
      <TextReveal text={title} as="h2" className="lg-section-title" />
      {subhead && (
        <p className="mt-2.5 text-[0.95rem] text-[#374157] leading-[1.58] max-w-[60ch]">
          {subhead}
        </p>
      )}
    </div>
  );
}
