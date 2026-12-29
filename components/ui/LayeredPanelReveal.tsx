"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { IMPACT_PANELS, type ImpactPanel } from "../../lib/impactPanels";

const ACCENT = {
  blue: { bar: "bg-[#00d2ff]", text: "text-[#00d2ff]", glow: "rgba(0,210,255,0.20)" },
  royal: { bar: "bg-[#0070f3]", text: "text-[#38bdf8]", glow: "rgba(0,112,243,0.28)" },
  sky: { bar: "bg-[#38bdf8]", text: "text-[#38bdf8]", glow: "rgba(56,189,248,0.20)" },
  green: { bar: "bg-[#00ff88]", text: "text-[#00ff88]", glow: "rgba(0,255,136,0.18)" },
} as const;

export default function LayeredPanelReveal({
  panels = IMPACT_PANELS,
}: {
  panels?: ImpactPanel[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div id="impact" ref={containerRef} className="relative">
      {panels.map((panel, i) => (
        <Panel
          key={panel.title}
          panel={panel}
          panels={panels}
          index={i}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

function Panel({
  panel,
  panels,
  index,
  progress,
}: {
  panel: ImpactPanel;
  panels: ImpactPanel[];
  index: number;
  progress: MotionValue<number>;
}) {
  const total = panels.length;
  const isLast = index === total - 1;
  const first = index === 0;
  const step = 1 / (total - 1);
  const start = index * step;
  const end = (index + 1) * step;
  const enter = first ? [0, 1] : [(index - 1) * step, index * step];

  const scale = useTransform(progress, [start, end], [1, 0.94]);
  const dim = useTransform(progress, [start, end], [1, 0.55]);
  const textY = useTransform(progress, enter, first ? [0, 0] : [60, 0]);
  const textOpacity = useTransform(progress, enter, first ? [1, 1] : [0, 1]);
  const cardScale = useTransform(progress, enter, first ? [1, 1] : [1.05, 1]);

  const a = ACCENT[panel.accent];

  return (
    <div className="sticky top-0 h-screen w-full overflow-hidden">
      <motion.div
        style={{
          scale: isLast ? 1 : scale,
          opacity: isLast ? 1 : dim,
          backgroundColor: "#020408",
        }}
        className="relative h-full w-full border-t border-white/10"
      >
        <div className="mx-auto grid h-full w-full max-w-[1600px] grid-cols-1 items-center gap-6 px-5 pb-8 pt-24 md:grid-cols-[1fr_1.15fr] md:gap-14 md:px-10 md:pt-20">
          {/* Left */}
          <motion.div style={{ y: textY, opacity: textOpacity }} className="space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#00d2ff]">
              <span>02</span>
              <span className="h-px w-8 bg-[#00ff88]/60" />
              <span>Impact</span>
            </div>

            <h3 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
              {panel.title}
            </h3>
            <p className="max-w-xl text-base leading-relaxed text-white/60 md:text-xl">
              {panel.description}
            </p>

            <ul className="hidden gap-2 border-t border-white/10 pt-6 md:grid">
              {panels.map((p, i) => (
                <li
                  key={p.title}
                  className={`flex items-center gap-4 font-mono text-sm uppercase tracking-wider transition-colors ${
                    i === index ? "text-white" : "text-white/25"
                  }`}
                >
                  <span className={i === index ? a.text : ""}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`h-px transition-all ${
                      i === index ? `w-12 ${a.bar}` : "w-6 bg-white/20"
                    }`}
                  />
                  {p.title}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right */}
          <motion.div
            style={{ scale: cardScale }}
            className="relative flex h-[min(62vh,620px)] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.01] p-6 shadow-2xl md:h-[min(70vh,640px)] md:p-10"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(60% 60% at 85% 5%, ${a.glow}, transparent 70%)`,
              }}
            />

            <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
              <span>{panel.tagline}</span>
              <span>
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="relative">
              <div className="text-7xl font-semibold leading-none tracking-tight text-white md:text-[9rem]">
                {panel.metric}
              </div>
              <p className={`mt-3 text-base md:text-xl ${a.text}`}>{panel.metricLabel}</p>
            </div>

            <ul className="relative divide-y divide-white/10 border-t border-white/10 text-sm text-slate-300 md:text-base">
              {panel.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 py-3">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${a.bar}`} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}