"use client";

import { useEffect, useState } from "react";
import { JOIN_DATE } from "@/lib/data";

// Pratheepa's career start (Oracle WMS Executive, TCS)
const START_LABEL = "Jun 2017";

function getService() {
  const now = new Date();
  let months =
    (now.getFullYear() - JOIN_DATE.getFullYear()) * 12 +
    (now.getMonth() - JOIN_DATE.getMonth());
  if (now.getDate() < JOIN_DATE.getDate()) months -= 1;
  months = Math.max(months, 0);
  return { years: Math.floor(months / 12), months: months % 12 };
}

export default function Footer() {
  const [service, setService] = useState<{ years: number; months: number } | null>(null);

  useEffect(() => {
    setService(getService());
  }, []);

  const label = service
    ? [
        service.years > 0 ? `${service.years} ${service.years === 1 ? "yr" : "yrs"}` : null,
        service.months > 0 ? `${service.months} ${service.months === 1 ? "mo" : "mos"}` : null,
      ]
        .filter(Boolean)
        .join(" ")
    : "";

  return (
    <footer className="relative z-10 mt-12 border-t border-white/10 bg-[#020306]/90 py-8 text-center text-xs text-neutral-400 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 px-6 sm:flex-row">
        <div>&copy; {new Date().getFullYear()} Pratheepa Balasubramaniam. All rights reserved.</div>
        <div className="font-mono text-[11px]">
          In Service Since: <strong className="text-[#00ff88]">{START_LABEL}</strong>
          {label && <> ({label})</>}
        </div>
      </div>
    </footer>
  );
}