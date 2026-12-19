"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";

export default function ResumeModal({
  open,
  onClose,
  src,
  downloadName,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  downloadName: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.94, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 24, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#00ff88]/30 bg-[#070b14] shadow-[0_0_60px_-10px_rgba(0,255,136,0.25)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#00ff88]">
                Original Resume &bull; PDF
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={src}
                  download={downloadName}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00d2ff] to-[#00ff88] px-3.5 py-2 text-xs font-extrabold text-black"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-bold text-neutral-200 transition hover:bg-white/10"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> New tab
                </a>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <iframe
              src={`${src}#view=FitH`}
              title="Pratheepa Balasubramaniam Resume"
              className="h-full w-full flex-1 bg-white"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}