"use client";

import { ROADMAP } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";

export default function RoadmapSection() {
  return (
    <div className="space-y-6 pt-4">
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-[#00ff88]" />
        <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00ff88]">
          Retail Systems &amp; AI Progression Matrix
        </h3>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ROADMAP.map((topic, i) => {
          const badgeColor =
            topic.status === "Mastered"
              ? "bg-[#00ff88]/10 text-[#00ff88] border-[#00ff88]/30"
              : topic.status === "In Progress"
              ? "bg-[#00d2ff]/10 text-[#00d2ff] border-[#00d2ff]/30"
              : "bg-white/5 text-neutral-400 border-white/10";
          return (
            <GlassCard
              key={topic.name}
              direction={i % 2 === 0 ? "left" : "right"}
              containerClassName="rounded-2xl"
              className="space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-bold text-white">
                  {String(i + 1).padStart(2, "0")}. {topic.name}
                </span>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${badgeColor}`}
                >
                  {topic.status}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-neutral-400">{topic.desc}</p>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard containerClassName="rounded-3xl" className="space-y-3">
        <h4 className="text-base font-bold text-white">The AI Transition Principle</h4>
        <div className="rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed text-[#00d2ff] sm:text-sm">
          “Use LLMs for understanding, search, and explanation. <br />
          Use validated Oracle data, business rules, and human approval for inventory, pricing, and financial decisions. <br />
          Domain expertise must always govern the AI, not the other way around.”
        </div>
      </GlassCard>
    </div>
  );
}