"use client";

import { Bot, Database, Warehouse } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const colorMap = {
  cyan: "bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/20",
  green: "bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20",
  mixed: "bg-gradient-to-r from-[#00d2ff]/10 to-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20",
} as const;

const pillars = [
  {
    icon: Warehouse,
    title: "Retail Systems Mastery",
    desc: "Deep hands-on experience across Oracle WMS, RMS, RIM, and RESA — from configuration to production support across 13 regional distribution centers.",
    badge: colorMap.cyan,
    direction: "left" as const,
  },
  {
    icon: Database,
    title: "Oracle PL/SQL & Forms Engineering",
    desc: "Stored procedures, packages, triggers, Oracle Forms Developer 12c screens, and Explain Plan SQL tuning for multi-million-row retail transactions.",
    badge: colorMap.green,
    direction: "up" as const,
  },
  {
    icon: Bot,
    title: "Leadership & Retail AI Transition",
    desc: "Mentored analysts, established 40 SOPs, and is actively building RAG pipelines, Qdrant vector databases, and deterministic AI agents.",
    badge: colorMap.mixed,
    direction: "right" as const,
  },
];

export default function PillarsRow() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {pillars.map((p) => {
        const Icon = p.icon;
        return (
          <GlassCard
            key={p.title}
            direction={p.direction}
            containerClassName="rounded-3xl"
            className="space-y-4 p-8"
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${p.badge}`}>
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-white">{p.title}</h3>
            <p className="text-xs leading-relaxed text-neutral-400">{p.desc}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}