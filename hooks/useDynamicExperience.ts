"use client";

import { useEffect, useState } from "react";
import { JOIN_DATE } from "@/lib/data";

const CURRENT_ROLE_START = JOIN_DATE;

const DAY_MS = 86_400_000;

function monthsBetween(from: Date, to: Date) {
  let m = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) m -= 1;
  return Math.max(0, m);
}

function formatMonths(total: number) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo${m > 1 ? "s" : ""}` : ""]
    .filter(Boolean)
    .join(" ");
}

const initial = {
  days: 0,
  months: 0,
  years: "0.0",
  yearsWhole: 0,
  yearsText: "Several years",
  total: "",
  current: "",
};

export function useDynamicExperience() {
  const [elapsed, setElapsed] = useState(initial);

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const days = Math.floor((now.getTime() - JOIN_DATE.getTime()) / DAY_MS);
      const months = monthsBetween(JOIN_DATE, now);
      const yearsWhole = Math.floor(months / 12);
      setElapsed({
        days,
        months,
        years: (days / 365.25).toFixed(1),
        yearsWhole,
        yearsText: yearsWhole > 0 ? `${yearsWhole}+ years` : "Several years",
        total: formatMonths(months),
        current: formatMonths(monthsBetween(CURRENT_ROLE_START, now)),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  return elapsed;
}