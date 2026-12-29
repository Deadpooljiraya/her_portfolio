"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export interface AccordionItem {
  id: string;
  label: string;
  index?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  content?: React.ReactNode;
  image?: string;
  background?: string;
}

interface AccordionSplitProps {
  items: AccordionItem[];
  defaultActive?: number | null;
  height?: string;
  activeFlex?: number;
  borderRadius?: string;
}

export default function AccordionSplit({
  items,
  defaultActive = 0,
  height = "40rem",
  activeFlex = 6,
  borderRadius = "1.5rem",
}: AccordionSplitProps) {
  const [active, setActive] = useState<number | null>(defaultActive);

  return (
    <div
      className="flex h-[64rem] w-full flex-col overflow-hidden border border-white/10 md:h-[var(--acc-h)] md:flex-row"
      style={{ "--acc-h": height, borderRadius } as React.CSSProperties}
    >
      {items.map((item, i) => {
        const isActive = active === i;
        const overlay = `linear-gradient(rgba(2,4,8,${isActive ? 0.15 : 0.45}), rgba(2,4,8,${
          isActive ? 0.85 : 0.7
        }))`;
        const backdrop = item.image
          ? `${overlay}, url(${item.image})`
          : item.background
          ? `${overlay}, ${item.background}`
          : overlay;

        return (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onClick={() => setActive(isActive ? null : i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(isActive ? null : i);
              }
            }}
            className="group relative flex min-h-0 min-w-0 cursor-pointer flex-col justify-end overflow-hidden border-t border-white/10 p-5 outline-none first:border-t-0 focus-visible:ring-2 focus-visible:ring-[#00d2ff]/60 md:border-l md:border-t-0 md:p-8 md:first:border-l-0"
            style={{
              flex: isActive ? `${activeFlex} 1 0%` : "1 1 0%",
              transition: "flex 0.55s cubic-bezier(0.4,0,0.2,1)",
              backgroundImage: backdrop,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="pointer-events-none absolute inset-0 bg-white/0 transition-colors duration-200 group-hover:bg-white/[0.04]" />

            {isActive && (
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00d2ff] to-[#00ff88]" />
            )}

            <div
              className={`absolute left-5 top-5 z-10 flex items-center gap-3 transition-all duration-500 ${
                isActive
                  ? "md:left-8 md:top-8 md:flex-row"
                  : "md:left-1/2 md:top-8 md:-translate-x-1/2 md:flex-col"
              }`}
            >
              {item.index && (
                <span className="font-mono text-xs text-[#00ff88]">{item.index}</span>
              )}
              <h3
                className={`text-xs font-semibold uppercase tracking-[0.18em] text-white ${
                  isActive ? "" : "md:rotate-180 md:[writing-mode:vertical-rl]"
                }`}
              >
                {item.label}
              </h3>
            </div>

            {isActive && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="relative z-10 w-full md:min-w-[32rem]"
              >
                {item.eyebrow && (
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00d2ff]">
                    {item.eyebrow}
                  </p>
                )}
                {item.title && (
                  <p className="mb-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {item.title}
                  </p>
                )}
                {item.description && (
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
                    {item.description}
                  </p>
                )}
                {item.content && <div className="mt-5">{item.content}</div>}
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}