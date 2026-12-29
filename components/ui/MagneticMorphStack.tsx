"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { JOIN_DATE } from "@/lib/data";
import { asset } from "@/lib/paths";
import RoleShift from "@/components/ui/RoleShift";

const TEAM_SIZE = 4;
const HIGHLIGHTS = [
  { big: String(TEAM_SIZE), title: "Leadership", text: "Team of 4, with 40% faster ticket resolution in six months." },
  { big: "30+", title: "Delivery", text: "30 change requests deployed in each year." },
  { big: "20+", title: "Automation", text: "20+ PL/SQL jobs automated, cutting ticket volume by 25% in six months." },
  { big: "95%", title: "Responsiveness", text: "Client tickets resolved within 24 hours, even during festive peaks." },
];

export default function MagneticMorphStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [photoOk, setPhotoOk] = useState(true);

  const years = Math.floor((Date.now() - JOIN_DATE.getTime()) / (365.25 * 24 * 3600 * 1000));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const heroScale = useTransform(p, [0, 0.4], [1, 0.5]);
  const heroX = useTransform(p, [0, 0.4], ["0%", "-20%"]);
  const heroRadius = useTransform(p, [0, 0.4], ["0rem", "2rem"]);
  const heroOpacity = useTransform(p, [0.3, 0.5], [1, 0]);
  const heroTextOpacity = useTransform(p, [0, 0.2], [1, 0]);

  const contentX = useTransform(p, [0.3, 0.6], ["100%", "0%"]);
  const contentOpacity = useTransform(p, [0.3, 0.5], [0, 1]);

  return (
    <div id="home" ref={containerRef} className="relative h-[350vh]">
              <div className="absolute left-1/2 top-0 z-30 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale: heroScale, x: heroX, borderRadius: heroRadius, opacity: heroOpacity }}
          className="relative z-20 h-full w-full overflow-hidden border border-white/10 bg-[#050b14] shadow-2xl md:!opacity-100"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 60% at 75% 40%, rgba(0,112,243,0.28), transparent 65%), radial-gradient(50% 50% at 10% 100%, rgba(0,255,136,0.10), transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundSize: "56px 56px",
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
              maskImage: "radial-gradient(ellipse at 60% 40%, #000 0%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at 60% 40%, #000 0%, transparent 75%)",
            }}
          />

          {photoOk && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset("/pratheepa.png")}
              alt="Pratheepa Balasubramaniam"
              onError={() => setPhotoOk(false)}
              className="absolute bottom-0 right-0 hidden h-[85%] w-auto max-w-[55%] object-contain object-bottom opacity-90 md:block"
              style={{
                maskImage: "linear-gradient(to left, #000 65%, transparent)",
                WebkitMaskImage: "linear-gradient(to left, #000 65%, transparent)",
              }}
            />
          )}

          <motion.div
            style={{ opacity: heroTextOpacity }}
            className="absolute inset-0 flex flex-col justify-center px-6 md:px-20"
          >
            <RoleShift className="mb-5" />
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl lg:text-8xl">
              Pratheepa
              <br />
              Balasubramaniam
            </h1>
            <p className="mt-6 max-w-xl text-base text-slate-400 md:text-lg">
              SQL, PL/SQL, Oracle Forms and team leadership at Tata Consultancy Services, Chennai.
            </p>
            <div className="mt-10 flex items-center gap-3 text-sm text-slate-400">
              <span className="h-px w-10 bg-[#00ff88]/70" />
              Scroll to explore
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ x: contentX, opacity: contentOpacity }}
          className="absolute right-[5%] z-10 w-[90%] md:w-[38%]"
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00d2ff]">About</p>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
                Dependable systems,
                <br />
                led with clarity.
              </h2>
              <p className="text-base leading-relaxed text-slate-400 md:text-lg">
                {years}+ years at TCS, from Oracle WMS support on major UAE retail projects to
                PL/SQL development and leading a team of {TEAM_SIZE}.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {HIGHLIGHTS.map((h) => (
                    <div
                    key={h.title}
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition-colors hover:border-[#00d2ff]/40"
                    >
                    <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-semibold text-white">{h.title}</h4>
                        <span className="bg-gradient-to-r from-[#00d2ff] to-[#00ff88] bg-clip-text text-xl font-semibold text-transparent">
                        {h.big}
                        </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{h.text}</p>
                    </div>
                ))}
                </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full btn-grad px-7 py-3 text-sm font-semibold transition active:scale-95"
            >
              View selected work
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <div className="absolute right-0 top-0 z-0 h-full w-1/2 bg-white/[0.015]" />
      </div>

      <div className="absolute bottom-0 left-1/2 z-30 h-px w-full max-w-7xl -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}