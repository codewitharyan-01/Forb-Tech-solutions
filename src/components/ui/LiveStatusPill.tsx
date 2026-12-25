"use client";

import React, { useEffect, useState } from "react";

export function LiveStatusPill() {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const formatIST = () => {
      try {
        return new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
          .format(new Date())
          .toLowerCase();
      } catch {
        return "";
      }
    };

    const raf = window.requestAnimationFrame(() => setClock(formatIST()));
    const id = window.setInterval(() => {
      setClock(formatIST());
    }, 30000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-white/95 max-w-full">
      <span className="lg-live-dot" aria-hidden="true" />
      <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.05em] text-[#0b7a5d] whitespace-nowrap">
        Open for Builds &bull; Gujarat
      </span>
      {clock && (
        <span className="hidden min-[391px]:inline-block pl-2 border-l border-[#0d1220]/12 text-[0.7rem] font-bold text-[#606d85] tabular-nums whitespace-nowrap">
          IST {clock}
        </span>
      )}
    </div>
  );
}
