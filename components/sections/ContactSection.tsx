"use client";

import React from "react";
import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

const contacts = [
  {
    icon: Mail,
    label: "Email Address",
    value: "prathebala@gmail.com",
    href: "mailto:prathebala@gmail.com",
    color: "bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/30",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91-8675458173",
    href: "tel:+918675458173",
    color: "bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30",
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    value: "linkedin.com/in/prathebala057",
    href: "https://www.linkedin.com/in/prathebala057",
    color: "bg-[#00d2ff]/10 text-[#00d2ff] border border-[#00d2ff]/30",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, India",
    href: null,
    color: "bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30",
  },
];

export default function ContactSection() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <p className="text-center text-xs text-neutral-400">
        Open to Oracle Retail WMS/RMS Technical Lead, PL/SQL Developer, and Retail AI Engineer roles.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {contacts.map((c) => {
          const Icon = c.icon;
          const inner = (
            <>
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${c.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-neutral-400">{c.label}</div>
                <div className="truncate font-mono text-xs font-bold text-white">{c.value}</div>
              </div>
            </>
          );

          return c.href ? (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              whileHover={{ y: -3 }}
              className="flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-[rgba(6,12,24,0.75)] p-5 backdrop-blur-xl transition hover:border-[#00ff88]/40"
            >
              {inner}
            </motion.a>
          ) : (
            <motion.div
              key={c.label}
              whileHover={{ y: -3 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[rgba(6,12,24,0.75)] p-5 backdrop-blur-xl transition"
            >
              {inner}
            </motion.div>
          );
        })}
      </div>

      <GlassCard containerClassName="rounded-3xl" className="space-y-4 p-8 text-center">
        <h3 className="text-lg font-bold text-white">
          Looking for a proven Retail Tech Leader who understands both enterprise stability and emerging AI?
        </h3>
        <p className="mx-auto max-w-xl text-xs text-neutral-400">
          I bring 8+ years of high-volume retail supply chain experience at TCS (13 warehouses, 95% festive SLA)
          coupled with ongoing hands-on engineering in vector search, RAG pipelines, and intelligent automation.
        </p>
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href="mailto:prathebala@gmail.com?subject=Enterprise%20Opportunity%20Discussion%20with%20Pratheepa"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] px-7 py-3.5 text-xs font-extrabold text-black shadow-xl shadow-[#00ff88]/20"
        >
          <Send className="h-4 w-4" />
          <span>Send Direct Message</span>
        </motion.a>
      </GlassCard>
    </div>
  );
}