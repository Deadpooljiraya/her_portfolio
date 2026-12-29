"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const AUTO_HIDE = true;

const LINKS = [
  { id: "projects", n: "01", label: "Work" },
  { id: "impact", n: "02", label: "Impact" },
  { id: "automation", n: "03", label: "Automation" },
  { id: "experience", n: "04", label: "Experience" },
  { id: "contact", n: "05", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [hovered, setHovered] = useState<string | null>(null);
  const lastY = useRef(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (AUTO_HIDE) {
        if (y > lastY.current + 4 && y > 240) setHidden(true);
        else if (y < lastY.current - 4) setHidden(false);
      }
      lastY.current = y;

      let current = "";
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = l.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const highlight = hovered ?? active;

  return (
    <motion.header
      animate={{ y: hidden && !open ? -110 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3"
    >
      <div className="w-full max-w-6xl">
        <div
          className={`relative flex h-14 items-center justify-between overflow-hidden rounded-full border px-3 pl-4 transition-all duration-300 md:px-4 ${
            scrolled || open
              ? "border-white/10 bg-[#020408]/75 shadow-[0_8px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#00d2ff] to-[#00ff88] p-px">
              <span className="flex h-full w-full items-center justify-center rounded-full bg-[#020408] text-[11px] font-semibold tracking-wider text-white transition-colors group-hover:text-[#00ff88]">
                PB
              </span>
            </span>
            <span className="hidden text-sm font-medium text-white sm:block">
              Pratheepa Balasubramaniam
            </span>
          </a>

          {/* Desktop links */}
          <nav
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHovered(null)}
          >
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onMouseEnter={() => setHovered(l.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  highlight === l.id ? "text-white" : "text-slate-400"
                }`}
              >
                {highlight === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-[#00d2ff]/30 bg-gradient-to-r from-[#00d2ff]/15 to-[#00ff88]/15"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      active === l.id ? "text-[#00ff88]" : "text-slate-600"
                    }`}
                  >
                    {l.n}
                  </span>
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          {/* CTA + menu button */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-[#00ff88] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[#00d2ff] active:scale-95 sm:inline-flex"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 md:hidden"
            >
              <span
                className={`absolute h-[2px] w-4 rounded bg-white transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-[2px] w-4 rounded bg-white transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute h-[2px] w-4 rounded bg-white transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>

          {/* Scroll progress */}
          <motion.div
            style={{ scaleX }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#0070f3] via-[#00d2ff] to-[#00ff88]"
          />
        </div>

        {/* Mobile panel */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="mt-2 overflow-hidden rounded-3xl border border-white/10 bg-[#020408]/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
            >
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition-colors ${
                    active === l.id
                      ? "bg-gradient-to-r from-[#00d2ff]/15 to-[#00ff88]/15 text-white"
                      : "text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#00ff88]">{l.n}</span>
                    {l.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" />
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-[#00ff88] py-3.5 text-sm font-semibold text-black"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}