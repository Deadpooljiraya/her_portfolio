"use client";

import { motion, useReducedMotion } from "framer-motion";

const LAYERS = [
  {
    color: "0,112,243",
    alpha: 0.42,
    size: "90vmax",
    pos: { left: "-28%", bottom: "-34%" },
    path: { x: [0, 120, -40, 0], y: [0, -90, 40, 0], scale: [1, 1.1, 0.96, 1] },
    duration: 34,
  },
  {
    color: "125,255,58",
    alpha: 0.26,
    size: "74vmax",
    pos: { right: "-26%", top: "8%" },
    path: { x: [0, -110, 50, 0], y: [0, 120, -50, 0], scale: [1, 0.95, 1.1, 1] },
    duration: 40,
  },
  {
    color: "0,210,255",
    alpha: 0.2,
    size: "60vmax",
    pos: { left: "-8%", top: "-32%" },
    path: { x: [0, 90, -60, 0], y: [0, 70, 20, 0], scale: [1, 1.08, 0.97, 1] },
    duration: 38,
  },
  {
    color: "0,255,136",
    alpha: 0.22,
    size: "64vmax",
    pos: { right: "-10%", bottom: "-34%" },
    path: { x: [0, -100, 60, 0], y: [0, -80, 30, 0], scale: [1, 1.08, 0.95, 1] },
    duration: 44,
  },
];

export default function AuroraBackground() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, #000 0%, #000 70%, rgba(0,0,0,0.6) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, #000 0%, #000 70%, rgba(0,0,0,0.6) 100%)",
      }}
    >
      {LAYERS.map((l, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full will-change-transform"
          style={{
            width: l.size,
            height: l.size,
            ...l.pos,
            background: `radial-gradient(closest-side, rgba(${l.color},${l.alpha}), rgba(${l.color},${
              l.alpha * 0.35
            }) 45%, transparent 72%)`,
          }}
          animate={reduce ? undefined : l.path}
          transition={{
            duration: l.duration,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        />
      ))}

      <div
        className="absolute inset-0"
        style={{
          backgroundSize: "72px 72px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.018) 1px, transparent 1px)",
          maskImage: "radial-gradient(ellipse at 50% 30%, #000 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, #000 0%, transparent 75%)",
        }}
      />
    </div>
  );
}