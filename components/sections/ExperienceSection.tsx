"use client";

import React, { useState } from "react";
import { Download, Eye, MapPin, Mail, Phone, ExternalLink, CheckCircle2 } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import ResumeModal from "@/components/modals/ResumeModal";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";
import { asset } from "@/lib/paths";

const RESUME_FILE = "/Pratheepa-Balasubramaniam-Resume.pdf";
const RESUME_DOWNLOAD_NAME = "Pratheepa_Balasubramaniam_Resume.pdf";

const ACHIEVEMENTS: [string, string][] = [
  ["50 Change Requests", "Successfully deployed 50 change requests using Oracle Forms and PL/SQL procedures in 1 year."],
  ["15 Batch Jobs Automated", "Automated 15 PL/SQL jobs running at fixed frequencies, decreasing ticket volume by 25% in six months."],
  ["40% Faster Resolution", "Led a team of 13, reducing ticket resolution time by 40% in six months."],
  ["95% Within 24 Hours", "Resolved 95% of client tickets within 24 hours, enhancing customer satisfaction during critical festive shopping events."],
  ["40 SOPs", "Created 40 SOPs detailing architecture, functional flows and processes."],
];

export default function ExperienceSection() {
  const elapsed = useDynamicExperience();
  const [viewerOpen, setViewerOpen] = useState(false);
  const resumeUrl = asset(RESUME_FILE);

  const openResume = () => {
    // Phones can't show a PDF inside an iframe, so open the file directly
    if (window.innerWidth < 768) {
      window.open(resumeUrl, "_blank");
      return;
    }
    setViewerOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-end gap-3">
        <button
          onClick={openResume}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] px-5 py-2.5 text-xs font-extrabold text-black shadow-lg shadow-[#00ff88]/20 transition hover:opacity-95"
        >
          <Eye className="h-4 w-4" />
          <span>View Original Resume</span>
        </button>
        <a
          href={resumeUrl}
          download={RESUME_DOWNLOAD_NAME}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold text-neutral-300 transition hover:bg-white/10"
        >
          <Download className="h-4 w-4" />
          <span>Download PDF</span>
        </a>
      </div>

      <ResumeModal
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        src={resumeUrl}
        downloadName={RESUME_DOWNLOAD_NAME}
      />

      <GlassCard containerClassName="rounded-[2.5rem]" className="space-y-8 p-8 sm:p-12">
        <div className="space-y-3 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Pratheepa Balasubramaniam
              </h3>
              <p className="mt-1 font-mono text-sm font-semibold text-[#00d2ff]">
                SQL &bull; PL/SQL &bull; Oracle Forms &bull; ORWMS &bull; Team Leadership
              </p>
              <p className="mt-2 font-mono text-xs text-[#00ff88]">
                Total experience: {elapsed.total || "—"} (updates automatically)
              </p>
            </div>
            <div className="space-y-1 text-right font-mono text-xs text-neutral-400">
              <div className="flex items-center justify-end gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#00d2ff]" />
                <span>Chennai, India</span>
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#00ff88]" />
                <span>+91-8675458173</span>
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#38bdf8]" />
                <span>prathebala@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://www.linkedin.com/in/prathebala057"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00ff88] underline hover:text-white"
            >
              <span>linkedin.com/in/prathebala057</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
            Summary
          </h4>
          <p className="text-xs leading-relaxed text-neutral-300 sm:text-sm">
            Accomplished PLSQL Developer with a proven track record at TCS, specializing in Oracle
            Retail Warehouse Management System (ORWMS) and effective team leadership. Successfully
            led a team of 13 in optimizing ticket management processes, resulting in improved
            operational efficiency. Demonstrated expertise in PL/SQL, SQL, and analytical
            problem-solving, delivering high-quality solutions while enhancing data integrity and
            automation. Committed to leveraging technical skills to drive continuous improvement and
            streamline operations.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00ff88]">
            Key Achievements
          </h4>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map(([title, text], i) => (
              <div
                key={title}
                className={`space-y-1 rounded-2xl border bg-black/40 p-4 ${
                  i % 2 === 0 ? "border-[#00d2ff]/20" : "border-[#00ff88]/20"
                }`}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#00d2ff]">
                  <CheckCircle2 className="h-4 w-4 text-[#00ff88]" /> {title}
                </div>
                <p className="text-xs text-neutral-400">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
            Experience &mdash; Tata Consultancy Services, Chennai
          </h4>

          <div className="space-y-2 border-l-2 border-[#00ff88]/40 py-1 pl-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-sm font-bold text-white">PLSQL Developer</strong>
              <span className="font-mono text-xs text-[#00ff88]">
                July 2020 &ndash; Current{elapsed.current ? ` · ${elapsed.current}` : ""}
              </span>
            </div>
            <ul className="list-inside list-disc space-y-1.5 pt-2 text-xs leading-relaxed text-neutral-300">
              <li>Customized Oracle forms to align with business specifications.</li>
              <li>Created and maintained database objects including tables, views, indexes, and triggers to ensure data integrity and efficiency.</li>
              <li>Developed robust error-handling mechanisms.</li>
              <li>Proficient with implementing joins, subqueries, and aggregate functions, loops and conditional statements using PL/SQL.</li>
              <li>Performed debugging of existing PLSQL code as part of bug fixing activities and performance improvement.</li>
              <li>Developed stored procedures, functions and packages using PLSQL to support the application development needs.</li>
              <li>Resolved customer issues by establishing workarounds and defect fixes.</li>
              <li>Automated routine database tasks through scripting, reducing manual intervention and improving productivity.</li>
            </ul>
          </div>

          <div className="space-y-2 border-l-2 border-[#00d2ff]/40 py-1 pl-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-sm font-bold text-white">Oracle WMS Executive</strong>
              <span className="font-mono text-xs text-[#00d2ff]">
                June 2017 &ndash; June 2020 &middot; 3 yrs
              </span>
            </div>
            <ul className="list-inside list-disc space-y-1.5 pt-2 text-xs leading-relaxed text-neutral-300">
              <li>Collaborated on three different Major Retail projects of UAE.</li>
              <li>Worked closely with customers in resolving critical operational challenges, reducing business disruption.</li>
              <li>Addressed and resolved client-reported issues in the WMS for a project spanning 13 warehouses operating across multiple territories in Middle East, improving system stability and smooth end to end supply chain operations (from receiving to shipping) along with e-Commerce processes.</li>
              <li>Managed ticket lifecycles using ServiceNow and ManageEngine.</li>
              <li>Prepared all necessary test cases and other supporting documents, ensuring seamless implementation of CRs.</li>
            </ul>
          </div>
        </div>

        <div className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
          <div className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
                Education
              </h4>
              <div className="text-xs text-neutral-300">
                <p className="font-bold text-white">Bachelor of Engineering (Electronics and Instrumentation)</p>
                <p className="text-neutral-400">Bannari Amman Institute of Technology, Tamil Nadu (March 2017)</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00ff88]">
                Languages
              </h4>
              <p className="font-mono text-xs text-neutral-300">
                &bull; Tamil (Native) &nbsp;&bull; English (Proficient) &nbsp;&bull; Hindi (Intermediate)
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
              Skills &amp; Tools
            </h4>
            <p className="text-xs text-neutral-300">
              <strong className="text-white">Programming:</strong> PL/SQL, SQL, Java
            </p>
            <p className="text-xs text-neutral-300">
              <strong className="text-white">Database:</strong> Oracle Database
            </p>
            <p className="text-xs text-neutral-300">
              <strong className="text-white">Tools:</strong> Toad, Oracle SQL Developer, Oracle Forms Developer 12c
            </p>
            <p className="text-xs text-neutral-300">
              <strong className="text-white">Soft skills:</strong> Leadership, Analytical Problem-Solving, Communication, Collaboration, Bug tracking
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}