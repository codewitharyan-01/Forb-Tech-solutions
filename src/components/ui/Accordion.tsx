"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({ items, allowMultiple = false, className = "" }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(items.length > 0 ? [items[0].id] : []);

  const toggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={`glass-tray ${className}`}>
      <div className="flex flex-col gap-2">
        {items.map((item) => {
          const isOpen = openIds.includes(item.id);
          const headingId = `accordion-heading-${item.id}`;
          const panelId = `accordion-panel-${item.id}`;

          return (
            <div key={item.id} className="glass-card-strong overflow-x-clip">
              <h3>
                <button
                  type="button"
                  id={headingId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  className="lg-tap w-full flex items-center justify-between text-left px-5 sm:px-6 py-4 sm:py-4.5 min-h-[54px] font-bold text-[0.95rem] sm:text-[1rem] text-[#0d1220] hover:text-[#0071e3] transition-colors select-none tracking-[-0.02em] cursor-pointer"
                >
                  <span className="pr-4">{item.question}</span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "glass-pill-dark text-white"
                        : "glass-pill-white text-[#374157]"
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={headingId}
                className={`grid transition-[grid-template-rows,opacity] duration-250 ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
                style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
              >
                <div className="overflow-hidden">
                  <div className="px-5 sm:px-6 pb-5 pt-0.5 prose-justify text-[0.88rem] text-[#374157] leading-[1.62]">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
