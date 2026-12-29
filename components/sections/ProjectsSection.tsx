"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import AccordionSplit, { type AccordionItem } from "@/components/ui/AccordionSplit";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectModal from "@/components/modals/ProjectModal";
import { RETAIL_ACHIEVEMENTS, type Project } from "@/lib/data";

const BACKDROPS = [
  "radial-gradient(120% 90% at 0% 0%, rgba(0,210,255,0.32), transparent 60%), linear-gradient(135deg,#020408,#06121c)",
  "radial-gradient(120% 90% at 100% 0%, rgba(0,112,243,0.34), transparent 60%), linear-gradient(135deg,#020408,#060e1c)",
  "radial-gradient(120% 90% at 0% 100%, rgba(0,255,136,0.22), transparent 60%), linear-gradient(135deg,#020408,#06161a)",
  "radial-gradient(120% 90% at 100% 100%, rgba(56,189,248,0.28), transparent 60%), linear-gradient(135deg,#020408,#08121e)",
  "radial-gradient(120% 90% at 50% 0%, rgba(0,255,136,0.20), transparent 60%), linear-gradient(135deg,#020408,#061a16)",
  "radial-gradient(120% 90% at 100% 50%, rgba(0,112,243,0.30), transparent 60%), linear-gradient(135deg,#020408,#07111f)",
];

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  const items: AccordionItem[] = RETAIL_ACHIEVEMENTS.map((p, i) => ({
    id: p.id,
    index: String(i + 1).padStart(2, "0"),
    label: p.cat,
    eyebrow: p.cat,
    title: p.title,
    description: p.tagline,
    background: BACKDROPS[i % BACKDROPS.length],
    content: (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Challenge
            </p>
            <p className="mt-1.5 line-clamp-4 text-sm leading-relaxed text-slate-300">
              {p.problem}
            </p>
          </div>
          <div className="border-l-2 border-[#00ff88]/70 pl-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00ff88]">
              Impact
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white">{p.impact}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Tools
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.tech.slice(0, 7).map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[#00d2ff]/30 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelected(p);
            }}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#00ff88] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#00d2ff]"
          >
            Full details
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    ),
  }));

  return (
    <section id="projects" className="space-y-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title="Retail systems and leadership"
          description="Six areas of delivery from Oracle WMS support to PL/SQL development."
        />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
          {String(RETAIL_ACHIEVEMENTS.length).padStart(2, "0")} projects · click a panel
        </p>
      </div>
      <AccordionSplit items={items} defaultActive={0} height="40rem" activeFlex={6} />
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}