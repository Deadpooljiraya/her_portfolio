"use client";

import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectModal from "@/components/modals/ProjectModal";
import { AI_PROJECTS, type Project } from "@/lib/data";

export default function AiWorkflowsSection() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const reduce = useReducedMotion() ?? false;

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(AI_PROJECTS.map((p) => p.cat)))],
    []
  );

  const visible = filter === "All" ? AI_PROJECTS : AI_PROJECTS.filter((p) => p.cat === filter);

  return (
    <section id="automation" className="space-y-10">
      <SectionHeading
        index="03"
        eyebrow="Automation"
        title="Enterprise automation and AI systems"
        description="Agents and workflows built around retail operations. Filter by area, then open any card to see the pipeline."
      />

      {/* Filter bar */}
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
        {categories.map((c) => {
          const active = filter === c;
          const count = c === "All" ? AI_PROJECTS.length : AI_PROJECTS.filter((p) => p.cat === c).length;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`relative shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-transparent text-black"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-[#00d2ff]/40 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="ai-filter-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d2ff] to-[#00ff88]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {c}
                <span
                  className={`rounded-full px-1.5 text-[10px] font-semibold ${
                    active ? "bg-black/15 text-black" : "bg-white/10 text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Cards */}
      <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <AiCard
              key={p.id}
              project={p}
              index={i}
              reduce={reduce}
              onOpen={() => setSelected(p)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function AiCard({
  project: p,
  index,
  reduce,
  onOpen,
}: {
  project: Project;
  index: number;
  reduce: boolean;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const fx = useMotionValue(0.5);
  const fy = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(fy, [0, 1], [5, -5]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(fx, [0, 1], [-5, 5]), { stiffness: 220, damping: 22 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${px}px ${py}px, rgba(0,210,255,0.15), transparent 70%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    px.set(x);
    py.set(y);
    fx.set(x / r.width);
    fy.set(y / r.height);
  };

  const onLeave = () => {
    setHovered(false);
    fx.set(0.5);
    fy.set(0.5);
  };

  const steps = p.solution.length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={reduce ? undefined : onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white/10 p-px outline-none focus-visible:ring-2 focus-visible:ring-[#00d2ff]/70"
      >
        {/* Border beam */}
        {hovered && !reduce && (
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[150%]"
            style={{
              x: "-50%",
              y: "-50%",
              background:
                "conic-gradient(from 0deg, transparent 0 68%, #0070f3 80%, #00d2ff 90%, #00ff88 100%)",
            }}
            initial={{ rotate: 0, opacity: 0 }}
            animate={{ rotate: 360, opacity: 1 }}
            transition={{
              rotate: { duration: 5, ease: "linear", repeat: Infinity },
              opacity: { duration: 0.3 },
            }}
          />
        )}

        {/* Card body */}
        <div className="relative h-full rounded-[calc(1.5rem-1px)] bg-[#050a12] p-6 md:p-8">
          {!reduce && (
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: spotlight }}
            />
          )}

          <span className="pointer-events-none absolute right-6 top-5 select-none font-mono text-6xl font-semibold text-white/[0.04] transition-colors duration-300 group-hover:text-[#00d2ff]/10 md:text-7xl">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="relative space-y-5" style={reduce ? undefined : { transform: "translateZ(30px)" }}>
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#00ff88]">
                {p.cat}
              </span>
              <span className="font-mono text-xs text-slate-500 transition-colors group-hover:text-[#00d2ff]">
                Click to inspect
              </span>
            </div>

            <h3 className="text-xl font-semibold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#00ff88] md:text-2xl">
              {p.title}
            </h3>

            <p className="text-sm leading-relaxed text-slate-400 md:text-base">{p.tagline}</p>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {p.tech.slice(0, 6).map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-[#00d2ff]/30"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Pipeline preview */}
            <div className="flex items-center gap-4 pt-1">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: Math.min(steps, 6) }).map((_, s) => (
                  <motion.span
                    key={s}
                    className="h-1.5 w-6 rounded-full bg-white/10"
                    animate={
                      hovered && !reduce
                        ? { backgroundColor: ["rgba(255,255,255,0.1)", "#00d2ff", "#00ff88"] }
                        : { backgroundColor: "rgba(255,255,255,0.1)" }
                    }
                    transition={{ duration: 0.45, delay: hovered ? s * 0.09 : 0 }}
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {steps}-step pipeline
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-[#00d2ff]">
              Inspect AI agent pipeline
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}