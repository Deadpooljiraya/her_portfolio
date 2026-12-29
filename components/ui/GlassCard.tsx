"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  onClick?: () => void;
  interactive?: boolean;
  direction?: "left" | "right" | "up" | "down" | string;
  delay?: number;
}

const OFFSET: Record<string, { x: number; y: number }> = {
  left: { x: -60, y: 0 },
  right: { x: 60, y: 0 },
  up: { x: 0, y: 40 },
  down: { x: 0, y: -40 },
};

export default function GlassCard({
  children,
  className,
  containerClassName,
  onClick,
  interactive = true,
  direction,
  delay = 0,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 300 });

  const spotlight = useMotionTemplate`radial-gradient(480px circle at ${smoothX}px ${smoothY}px, rgba(0,210,255,0.08), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const from = direction ? OFFSET[direction] ?? OFFSET.up : null;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      initial={from ? { opacity: 0, x: from.x, y: from.y } : undefined}
      whileInView={from ? { opacity: 1, x: 0, y: 0 } : undefined}
      viewport={from ? { once: true, margin: "-60px" } : undefined}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={interactive && onClick ? { y: -2 } : undefined}
      className={cn(
        "group relative overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors duration-300",
        interactive && "hover:border-[#00d2ff]/30",
        containerClassName
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: spotlight }}
      />
      <div className={cn("relative h-full w-full p-6", className)}>{children}</div>
    </motion.div>
  );
}