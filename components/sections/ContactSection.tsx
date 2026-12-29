"use client";

import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const rows = [
  { icon: Mail, label: "Email", value: "prathebala@gmail.com", href: "mailto:prathebala@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91-8675458173", href: "tel:+918675458173" },
  { icon: Linkedin, label: "LinkedIn", value: "in/prathebala057", href: "https://www.linkedin.com/in/prathebala057" },
  { icon: MapPin, label: "Location", value: "Chennai, India", href: null },
];

export default function ContactSection() {
  return (
    <section id="contact" className="grid gap-12 md:grid-cols-2 md:gap-16">
      <div className="space-y-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's work together."
          description="Open to PL/SQL, Oracle and team leadership opportunities."
        />
        <a
          href="mailto:prathebala@gmail.com?subject=Opportunity%20Discussion"
          className="inline-flex items-center gap-2 rounded-full bg-[#00ff88] px-7 py-3 text-sm font-semibold text-black transition hover:bg-[#00d2ff] active:scale-95"
        >
          Send a message
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <ul className="divide-y divide-white/10 border-y border-white/10">
        {rows.map((r) => {
          const Icon = r.icon;
          const inner = (
            <div className="flex items-center gap-4 py-5">
              <Icon className="h-5 w-5 text-[#00d2ff]" />
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {r.label}
                </div>
                <div className="truncate text-sm text-white">{r.value}</div>
              </div>
              {r.href && (
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-white" />
              )}
            </div>
          );
          return (
            <li key={r.label}>
              {r.href ? (
                <a
                  href={r.href}
                  target={r.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group block"
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}