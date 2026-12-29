"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = "",
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={className}
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#00d2ff]">
        <span>{index}</span>
        <span className="h-px w-8 bg-[#00ff88]/60" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}