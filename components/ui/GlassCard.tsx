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
}

export default function GlassCard({
  children,
  className,
  containerClassName,
  onClick,
  interactive = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 300 });

  const spotlight = useMotionTemplate`radial-gradient(480px circle at ${smoothX}px ${smoothY}px, rgba(34,211,238,0.06), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={interactive && onClick ? { y: -2 } : undefined}
      className={cn(
        "group relative overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors duration-300",
        interactive && "hover:border-white/20",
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