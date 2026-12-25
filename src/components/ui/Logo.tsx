"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export function Logo({ className = "", iconOnly = false }: LogoProps) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const hasTriggeredHQ = useRef(false);

  const handleStart = () => {
    hasTriggeredHQ.current = false;
    timeoutRef.current = setTimeout(() => {
      hasTriggeredHQ.current = true;
      router.push("/hq");
    }, 3000);
  };

  const handleEnd = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (hasTriggeredHQ.current) {
      hasTriggeredHQ.current = false;
      return;
    }

    router.push("/");
  };

  return (
    <button
      type="button"
      className={`lg-tap inline-flex items-center gap-2 select-none cursor-pointer bg-transparent border-0 p-0 ${className}`}
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
      onTouchCancel={handleEnd}
      onContextMenu={(e) => e.preventDefault()}
      onClick={handleClick}
      aria-label="ForbTech Home"
      style={{ WebkitTouchCallout: "none", WebkitUserSelect: "none", userSelect: "none" }}
    >
      <span className="w-7 h-7 rounded-full glass-pill-dark flex items-center justify-center text-white font-extrabold text-xs tracking-tight shrink-0">
        F
      </span>

      {!iconOnly && (
        <span className="font-extrabold text-[0.95rem] tracking-[-0.03em] text-[#0d1220] whitespace-nowrap pr-2">
          ForbTech
        </span>
      )}
    </button>
  );
}
