"use client";

import React, { useEffect, useRef, useState } from "react";

export interface SegmentedOption {
  id: string;
  label: string;
}

interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedControl({
  options,
  value,
  onChange,
  ariaLabel = "Filter options",
  className = "",
}: SegmentedControlProps) {
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const update = () => {
      const btn = buttonRefs.current[value];
      if (!btn) return;
      setThumb({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [value, options]);

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`glass-tray-pill p-1 inline-flex items-center max-w-full flex-wrap sm:flex-nowrap gap-0.5 ${className}`}
    >
      <div className="relative flex items-center flex-wrap sm:flex-nowrap gap-0.5">
        {thumb.ready && (
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-0 bottom-0 left-0 glass-pill-white transition-transform duration-300"
            style={{
              width: `${thumb.width}px`,
              transform: `translateX(${thumb.left}px)`,
              transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          />
        )}
        {options.map((opt) => {
          const isActive = opt.id === value;
          return (
            <button
              key={opt.id}
              ref={(el) => {
                buttonRefs.current[opt.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(opt.id)}
              className={`lg-tap relative z-10 px-3.5 sm:px-4 min-h-[38px] sm:min-h-[36px] rounded-full text-[0.78rem] font-semibold tracking-[-0.01em] whitespace-nowrap cursor-pointer transition-colors ${
                isActive
                  ? "text-[#0d1220] glass-pill-white sm:bg-transparent sm:border-transparent sm:shadow-none"
                  : "text-[#606d85] hover:text-[#0d1220]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
