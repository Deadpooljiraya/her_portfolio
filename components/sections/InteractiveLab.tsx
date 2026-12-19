"use client";

import { useMemo, useState } from "react";
import { Bot, Database } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

type SimResult = { cat: string; target: string; action: string; conf: number };
type SqlKey = "sarg" | "index" | "bind";

const CHIPS = [
  "RWS duplicate carton barcode scan clash on conveyor",
  "RMS / SIM SOH mismatch for Store 101 SKU",
  "RESA refund failure on payment gateway reversal",
  "Store manager RDP access locked during shift handover",
];

const SQL_OPTIONS: { key: SqlKey; title: string; desc: string }[] = [
  { key: "sarg", title: "Make Date Filter Sargable", desc: "Remove TRUNC() wrapping to unlock index range scans." },
  { key: "index", title: "Add Composite Index (store_id, txn_date)", desc: "Eliminates full table scans across high-volume transactions." },
  { key: "bind", title: "Use Oracle Bind Variables (:b_store_id)", desc: "Reduces hard parsing overhead in the shared pool." },
];

function classify(input: string): SimResult | null {
  const q = input.toLowerCase().trim();
  if (!q) return null;

  if (q.includes("carton") || q.includes("rws") || q.includes("wms") || q.includes("conveyor")) {
    return {
      cat: "RWS Duplicate Carton Resolution",
      target: "ORWMS DB → Carton Sequence & Pallet Logs",
      action: "Inspect duplicate barcode scan → Verify pallet weight → Trigger safe carton re-assignment.",
      conf: 97,
    };
  }
  if (q.includes("soh") || q.includes("mismatch") || q.includes("rms") || q.includes("sim")) {
    return {
      cat: "RMS / SIM SOH Mismatch Reconciliation",
      target: "SIM Inventory ↔ RMS ITEM_LOC_SOH",
      action: "Diff store transactions vs RMS ledger → Classify in-transit drift → Queue verified adjustment.",
      conf: 96,
    };
  }
  if (q.includes("refund") || q.includes("resa") || q.includes("payment")) {
    return {
      cat: "RESA Refund Failure Triage",
      target: "RESA Audit Logs → Qdrant Vector DB",
      action: "Match authorization token with reversal → Classify gateway timeout → Post verified RESA entry.",
      conf: 94,
    };
  }
  if (q.includes("rdp") || q.includes("access") || q.includes("user") || q.includes("lock")) {
    return {
      cat: "RDP / RMS User Lifecycle Bot",
      target: "Active Directory / Oracle RBAC Tables",
      action: "Verify HCM employee status → Unlock active session or provision role template → Log audit.",
      conf: 98,
    };
  }
  return {
    cat: "General L2 Escalation",
    target: "TCS Retail Support SME",
    action: "Capture logs and route to domain specialist for RCA.",
    conf: 76,
  };
}

export default function InteractiveLab() {
  const [simQuery, setSimQuery] = useState("");
  const [simResult, setSimResult] = useState<SimResult | null>(null);
  const [sqlState, setSqlState] = useState<Record<SqlKey, boolean>>({
    sarg: false,
    index: false,
    bind: false,
  });

  const runClassifier = (text: string) => setSimResult(classify(text));

  const cost = useMemo(() => {
    let c = 100;
    if (sqlState.sarg) c -= 25;
    if (sqlState.bind) c -= 15;
    if (sqlState.index) c -= sqlState.sarg ? 40 : 5;
    return c;
  }, [sqlState]);

  const accessPath =
    sqlState.index && sqlState.sarg
      ? "INDEX RANGE SCAN (idx_stock_store_date)"
      : sqlState.index
      ? "FULL SCAN (TRUNC prevents index use)"
      : "TABLE ACCESS FULL";

  const gain = 100 - cost;

  const dateFilter = sqlState.sarg
    ? "t.txn_date >= TRUNC(SYSDATE)\n   AND t.txn_date <  TRUNC(SYSDATE) + 1"
    : "TRUNC(t.txn_date) = TRUNC(SYSDATE)";

  const sqlText = `SELECT t.item_id, t.store_id, t.qty, t.txn_date
  FROM stock_txn t
 WHERE ${dateFilter}
   AND t.store_id = ${sqlState.bind ? ":b_store_id" : "101"};`;

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <GlassCard direction="left" containerClassName="rounded-3xl" className="space-y-5">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Retail AI Incident Classifier &amp; Router</h3>
            <p className="text-[11px] text-neutral-400">Simulates routing to RWS, RMS/SIM, RESA, or RDP bots.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CHIPS.map((text) => (
            <button
              key={text}
              onClick={() => {
                setSimQuery(text);
                runClassifier(text);
              }}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-[#00d2ff] transition hover:border-[#00ff88]/40 hover:bg-white/[0.08]"
            >
              “{text}”
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={simQuery}
            onChange={(e) => setSimQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && runClassifier(simQuery)}
            placeholder="Describe a retail support incident..."
            className="flex-1 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs text-white focus:border-[#00ff88] focus:outline-none"
          />
          <button
            onClick={() => runClassifier(simQuery)}
            className="shrink-0 rounded-2xl bg-gradient-to-r from-[#00d2ff] to-[#00ff88] px-5 py-3 text-xs font-extrabold text-black transition hover:opacity-95"
          >
            Classify &amp; Route
          </button>
        </div>

        {simResult && (
          <div className="space-y-3 rounded-2xl border border-[#00ff88]/30 bg-black/50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400">Classified Intent:</span>
                <span className="rounded-lg border border-[#00d2ff]/40 bg-[#00d2ff]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#00d2ff]">
                  {simResult.cat}
                </span>
              </div>
              <div className="font-mono text-xs text-[#00ff88]">Confidence: {simResult.conf}%</div>
            </div>

            <div className="grid gap-3 text-xs sm:grid-cols-2">
              <div>
                <div className="mb-1 font-mono font-semibold text-neutral-400">Target Route:</div>
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3 font-mono text-[#00d2ff]">
                  {simResult.target}
                </div>
              </div>
              <div>
                <div className="mb-1 font-mono font-semibold text-neutral-400">Pipeline:</div>
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3 text-neutral-200">
                  {simResult.action}
                </div>
              </div>
            </div>
          </div>
        )}
      </GlassCard>

      <GlassCard direction="right" containerClassName="rounded-3xl" className="space-y-5">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#00d2ff]/30 bg-[#00d2ff]/10 text-[#00d2ff]">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Oracle Query Optimization Simulator</h3>
            <p className="text-[11px] text-neutral-400">Toggle execution decisions and observe plan costs.</p>
          </div>
        </div>

        {SQL_OPTIONS.map((item) => (
          <div
            key={item.key}
            onClick={() => setSqlState((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
            className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 transition ${
              sqlState[item.key]
                ? "border-[#00ff88]/50 bg-[#00ff88]/10"
                : "border-white/10 bg-black/30"
            }`}
          >
            <div>
              <div className="text-xs font-bold text-white">{item.title}</div>
              <div className="text-[11px] text-neutral-400">{item.desc}</div>
            </div>
            <input
              type="checkbox"
              readOnly
              checked={sqlState[item.key]}
              className="pointer-events-none h-4 w-4 accent-[#00ff88]"
            />
          </div>
        ))}

        <div className="rounded-2xl border border-white/5 bg-black/50 p-4">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            Live Dynamic Query (query.sql):
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#00d2ff]">
            {sqlText}
          </pre>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/5 bg-black/50 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-neutral-400">Access Path:</span>
            <span className="font-mono font-bold text-[#00d2ff]">{accessPath}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono text-neutral-400">Relative Plan Cost:</span>
            <span className="font-mono text-sm font-bold text-[#00ff88]">{cost} / 100</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#00d2ff] to-[#00ff88] transition-all duration-300"
              style={{ width: `${gain}%` }}
            />
          </div>
          <div className="text-right text-[11px] text-neutral-400">
            Performance Gain: <strong className="text-[#00ff88]">{gain}%</strong>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}