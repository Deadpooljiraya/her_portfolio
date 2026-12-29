"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const START = "PL/SQL Developer · Oracle Retail WMS";
const KEEP = "PL/SQL Developer";
const TARGET = " → AI Automation Developer";

const TYPE_MS = 46;
const DELETE_MS = 24;

export default function RoleShift({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setText(KEEP + TARGET);
      setDone(true);
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    (async () => {
      await sleep(500);

      for (let i = 1; i <= START.length; i++) {
        if (cancelled) return;
        setText(START.slice(0, i));
        await sleep(TYPE_MS);
      }

      await sleep(1300);

      for (let i = START.length; i >= KEEP.length; i--) {
        if (cancelled) return;
        setText(START.slice(0, i));
        await sleep(DELETE_MS);
      }

      await sleep(350);

      const full = KEEP + TARGET;
      for (let i = KEEP.length + 1; i <= full.length; i++) {
        if (cancelled) return;
        setText(full.slice(0, i));
        await sleep(TYPE_MS + 8);
      }

      if (!cancelled) setDone(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [reduce]);

  const arrow = text.indexOf("→");
  const lead = arrow >= 0 ? text.slice(0, arrow) : text;
  const target = arrow >= 0 ? text.slice(arrow) : "";

  return (
    <p
      aria-label="PL/SQL Developer moving towards AI Automation Developer"
      className={`flex min-h-[2.5rem] flex-wrap items-center font-mono text-xs uppercase tracking-[0.18em] sm:text-sm md:tracking-[0.22em] ${className}`}
    >
      <span aria-hidden className="text-white/90">
        {lead}
      </span>
      {target && (
        <span
          aria-hidden
          className="whitespace-pre bg-gradient-to-r from-[#00d2ff] via-[#00ff88] to-[#9dff3a] bg-clip-text font-semibold text-transparent"
        >
          {target}
        </span>
      )}
      <span
        aria-hidden
        className={`ml-1 inline-block h-4 w-[2px] bg-[#00ff88] ${done ? "animate-pulse" : ""}`}
      />
    </p>
  );
}