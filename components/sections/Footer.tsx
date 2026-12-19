"use client";

import { useDynamicExperience } from "@/hooks/useDynamicExperience";

// Pratheepa's career start (Oracle WMS Executive, TCS)
const START_LABEL = "Jun 2017";

export default function Footer() {
  const elapsed = useDynamicExperience();

  return (
    <footer className="relative z-10 mt-12 border-t border-white/10 bg-[#020306]/90 py-8 text-center text-xs text-neutral-400 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 px-6 sm:flex-row">
        <div>&copy; {new Date().getFullYear()} Pratheepa Balasubramaniam. All rights reserved.</div>
        <div className="font-mono text-[11px]">
          In Service Since: <strong className="text-[#00ff88]">{START_LABEL}</strong>
          {elapsed.days > 0 && <> ({elapsed.days.toLocaleString()} Days)</>}
        </div>
      </div>
    </footer>
  );
}