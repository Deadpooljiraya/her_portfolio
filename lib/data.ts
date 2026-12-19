export const JOIN_DATE = new Date(2017, 5, 1); // June 2019 (TCS)

export const ROLES = [
  "Oracle WMS & Supply Chain Architect",
  "Enterprise PL/SQL & Oracle Forms 12c Specialist",
  "TCS Retail Tech Lead (13 Warehouses UAE & KSA)",
  "Autonomous Retail AI & Vector RAG Builder",
  "RMS, RIM & RESA Integration Specialist",
];

export interface Project {
  id: string;
  cat: string;
  title: string;
  tagline: string;
  tech: string[];
  problem: string;
  impact: string;
  solution: string[];
}

// -----------------------------------------------------------------------------
// CHAPTER 01: RETAIL SYSTEMS & LEADERSHIP ACHIEVEMENTS
// -----------------------------------------------------------------------------
export const RETAIL_ACHIEVEMENTS: Project[] = [
  {
    id: "cr-deployment-50",
    cat: "Change Management",
    title: "Enhancement Requests & Change Request Deployment",
    tagline:
      "Successfully deployed 50 production change requests using Oracle Forms and PL/SQL procedures in 1 year.",
    tech: ["Oracle Forms 12c", "PL/SQL", "Toad", "ServiceNow", "Test Case Automation"],
    problem:
      "Business and warehouse operations required rapid customization to keep pace with evolving GCC tax policies, e-commerce fulfillment routes, and cross-border customs mandates.",
    impact:
      "Zero rollback incidents across 50 production releases; improved warehouse operational turnaround and user satisfaction.",
    solution: [
      "Customized Oracle Forms to align with exact business and supply-chain specifications.",
      "Developed robust stored procedures, packages, and functions using PL/SQL to support dynamic application requirements.",
      "Created and maintained database objects (tables, views, composite indexes, triggers) ensuring data integrity.",
      "Prepared comprehensive test cases and validation scripts ensuring seamless implementation of all CRs.",
    ],
  },
  {
    id: "batch-automation-15",
    cat: "Batch Engineering",
    title: "Automation Through Batches: 15 Scheduled PL/SQL Engines",
    tagline:
      "Automated 15 PL/SQL jobs running at fixed frequencies, decreasing ticket volume by 25% in six months.",
    tech: ["Oracle PL/SQL", "DBMS_SCHEDULER", "Query Tuning", "Bulk Collect", "Exception Logging"],
    problem:
      "Repetitive daily operational issues, stuck queue items, and inventory sync discrepancies required heavy manual intervention from support engineers.",
    impact:
      "25% drop in total incident ticket volume within 6 months; eliminated 3+ hours of daily manual database scripting.",
    solution: [
      "Designed and deployed 15 autonomous PL/SQL daemon jobs using DBMS_SCHEDULER with dynamic retry handlers.",
      "Automated routine database tasks through PL/SQL scripting, drastically reducing manual engineering overhead.",
      "Implemented robust error-handling mechanisms and granular autonomous transaction audit logs.",
      "Optimized batch processing using BULK COLLECT and FORALL bulk bindings for multi-million row retail tables.",
    ],
  },
  {
    id: "team-leadership-13",
    cat: "Operational Leadership",
    title: "Effective Team Leadership: 13-Engineer Support Governance",
    tagline:
      "Led a team of 13 support engineers, reducing incident resolution time by 40% in six months.",
    tech: ["Team Leadership", "Incident Governance", "ServiceNow", "ManageEngine", "ITIL"],
    problem:
      "Inconsistent incident triage processes and ad-hoc troubleshooting led to prolonged ticket backlogs across UAE & Middle East stores.",
    impact:
      "40% reduction in average ticket resolution time within six months; established a high-performing, self-sufficient team culture.",
    solution: [
      "Re-engineered ticket lifecycle management workflows in ServiceNow and ManageEngine.",
      "Mentored team members in complex PL/SQL debugging, subqueries, analytical joins, and execution plan tuning.",
      "Established standard triage protocols, defect-fixing guidelines, and reliable operational workarounds.",
      "Conducted weekly root-cause analysis (RCA) reviews to eliminate recurring failure patterns.",
    ],
  },
  {
    id: "festive-sla-95",
    cat: "24/7 Production Support",
    title: "Timely Issue Resolution: 95% SLA During Peak Festive Surges",
    tagline:
      "Resolved 95% of client tickets within 24 hours during critical Middle East high-volume shopping seasons.",
    tech: ["ORWMS", "Oracle Forms", "SQL Performance Tuning", "Explain Plan", "L2/L3 Support"],
    problem:
      "Black Friday, Ramadan, and festive shopping surges created massive database lock contention and urgent warehouse scanner tickets.",
    impact:
      "Sustained 95% resolution compliance within 24 hours with zero operational downtime across retail logistics.",
    solution: [
      "Worked closely with warehouse operations and business users to resolve critical operational challenges with minimal disruption.",
      "Performed real-time debugging and tuning of existing PL/SQL code for defect fixes and query performance acceleration.",
      "Implemented efficient row-locking strategies to prevent transaction deadlocks during peak inventory wave releases.",
      "Maintained 24/7 on-call readiness to troubleshoot RF scanner failures and stuck picking waves.",
    ],
  },
  {
    id: "sops-documentation-40",
    cat: "Architecture & SOPs",
    title: "Detailed Architectural Documentation: 40 Enterprise SOPs",
    tagline:
      "Authored 40 comprehensive Standard Operating Procedures detailing architecture, functional flows, and RCA.",
    tech: ["Architecture Documentation", "Functional Flows", "System Stability", "SOP Development"],
    problem:
      "Knowledge was siloed among senior engineers, creating severe bottlenecks during onboarding and out-of-hours incident escalations.",
    impact:
      "Reduced new engineer onboarding time from weeks to days; standardized L1/L2 resolution steps across all territories.",
    solution: [
      "Documented end-to-end supply chain architecture spanning receiving, putaway, wave picking, cycle counts, and cross-dock shipping.",
      "Mapped functional data flows between Oracle WMS, RMS, RIM, and RESA systems.",
      "Created 40 step-by-step Standard Operating Procedures with verified query templates and defect workarounds.",
      "Conducted knowledge transfer (KT) sessions for regional teams across UAE and KSA.",
    ],
  },
  {
    id: "uae-13-warehouses-supply-chain",
    cat: "Supply Chain & Multi-DC",
    title: "3 Major UAE Retail Projects: 13 Warehouses Supply Chain Hub",
    tagline:
      "Governed end-to-end warehouse and e-Commerce logistics across 13 distribution centers in the Middle East.",
    tech: ["Oracle WMS (ORWMS)", "e-Commerce Logistics", "RF Scanning", "Cross-Dock Shipping", "ServiceNow"],
    problem:
      "Managing disparate receiving-to-shipping workflows across 13 multi-territory warehouses while supporting rapid omnichannel e-Commerce spikes.",
    impact:
      "Guaranteed 99%+ inventory accuracy and seamless supply chain continuity from dock receiving to customer delivery.",
    solution: [
      "Addressed and resolved client-reported WMS issues for 13 warehouses operating across multiple Middle East territories.",
      "Ensured smooth end-to-end supply chain operations from receiving to shipping along with e-Commerce fulfillment.",
      "Tuned RF scanner workflows and task queues for dock workers and inventory controllers.",
      "Delivered production stability across high-velocity omnichannel and warehouse operations.",
    ],
  },
];

// -----------------------------------------------------------------------------
// CHAPTER 02: ENTERPRISE AUTOMATION & AI WORKFLOWS
// -----------------------------------------------------------------------------
export const AI_PROJECTS: Project[] = [
  {
    id: "ai-rws-duplicate-carton",
    cat: "Retail AI & Robotics",
    title: "RWS Duplicate Carton Autonomous Resolution Agent",
    tagline:
      "Intelligent heuristic and vector detection agent resolving duplicate carton barcode clashes on warehouse conveyor lines.",
    tech: ["Python", "FastAPI", "Oracle WMS API", "Vector Embeddings", "Deterministic Guardrails"],
    problem:
      "When conveyor scanners or RF guns scan duplicate carton IDs during palletizing, wave picking locks up, causing conveyor gridlocks and dock delays.",
    impact:
      "Reduced carton clash triage from 25 minutes to under 20 seconds; autonomous verification ensures zero duplicate shipment dispatches.",
    solution: [
      "Automated inspection of carton sequence logs, weight validation, and historical pallet scans.",
      "Engineered an LLM diagnostic agent that explains the exact duplicate root-cause to the DC supervisor.",
      "Applied strict deterministic database validation before initiating inventory re-assignment scripts.",
    ],
  },
  {
    id: "ai-rms-sim-soh-mismatch",
    cat: "Inventory AI Reconciler",
    title: "RMS / SIM Stock on Hand (SOH) Mismatch Reconciler",
    tagline:
      "Continuous autonomous reconciliation pipeline resolving stock quantity drift between store inventory (SIM) and merchandising (RMS).",
    tech: ["Oracle PL/SQL", "Python", "FastAPI", "Data Reconciliation", "Audit Tracing"],
    problem:
      "Timing delays and failed interface polling between store POS/SIM transactions and central RMS tables produce phantom stockouts and incorrect replenishment orders.",
    impact:
      "Automated daily reconciliation of thousands of store SKU discrepancies with audit trails, eliminating manual multi-table queries.",
    solution: [
      "Automated multi-way reconciliation checking SIM inventory transactions against RMS item_loc_soh records.",
      "Classified transaction drift into known patterns (in-transit delay, unprocessed transfer, voided sale).",
      "Generated automated data correction packages with supervisor approval checkpoints.",
    ],
  },
  {
    id: "ai-refund-failure-triage",
    cat: "Financial Automation",
    title: "RESA & Payment Gateway Refund Failure Autonomous Triage",
    tagline:
      "Intelligent exception handler triaging sales audit reconciliation failures and payment gateway reversal errors.",
    tech: ["Oracle RESA", "Python API", "Payment Gateways", "Audit Logs", "Qdrant Vector DB"],
    problem:
      "Failed customer return refunds in store POS systems trigger complex mismatch exceptions across RESA audit logs and banking settlement files.",
    impact:
      "Reduced refund exception handling time by 80%; instant classification of bank timeouts vs RESA audit rejections.",
    solution: [
      "Vectorized past refund error patterns into Qdrant to immediately identify payment gateway code failures.",
      "Parsed tender transaction logs to match original authorization tokens with reversal attempts.",
      "Automated posting of adjustment entries in RESA audit tables once verified by finance constraints.",
    ],
  },
  {
    id: "ai-rdp-access-provisioning",
    cat: "Infrastructure Automation",
    title: "Store & Warehouse RDP Access Auto-Provisioning Engine",
    tagline:
      "Secure role-based RDP access provisioning and active session unlock bot for store cashiers and warehouse managers.",
    tech: ["Python", "Active Directory / LDAP", "PowerShell", "FastAPI", "RBAC Verification"],
    problem:
      "Store and warehouse terminal RDP lockouts during morning shift handovers generated urgent L1 tickets that delayed store openings.",
    impact:
      "Cut RDP access provisioning and locked-session clearance from 35 minutes to under 15 seconds.",
    solution: [
      "Engineered automated requester authorization verification using employee HCM records.",
      "Created secure terminal session unlock pipelines utilizing PowerShell and FastAPI endpoints.",
      "Integrated full audit trail logging detailing access grants, workstation IPs, and session timestamps.",
    ],
  },
  {
    id: "ai-rms-item-reclassification",
    cat: "Merchandising Automation",
    title: "RMS Item Reclassification & Hierarchy Workflow",
    tagline:
      "Automated retail merchandising item hierarchy reclassification engine with category-tree validation.",
    tech: ["Oracle RMS", "Oracle PL/SQL", "Hierarchy State Machine", "FastAPI", "Audit Logging"],
    problem:
      "Manually moving thousands of retail SKUs between departments, classes, and subclasses in RMS frequently resulted in broken inventory reports and tax mismatches.",
    impact:
      "100% data integrity across retail hierarchy updates; automated impact assessment prior to merchandise tree moves.",
    solution: [
      "Engineered an automated 5-step validation pipeline checking active store orders, in-transit transfers, and tax group mappings.",
      "Built PL/SQL bulk update procedures maintaining referential integrity across item master and location tables.",
      "Provided merchandisers with instant visual diff reports of downstream inventory implications.",
    ],
  },
  {
    id: "ai-rms-user-creation",
    cat: "User Lifecycle Automation",
    title: "RMS Enterprise User Creation & Role Provisioning Engine",
    tagline:
      "End-to-end automated retail user onboarding across RMS, RIM, and RESA database security tiers.",
    tech: ["Oracle PL/SQL", "FastAPI", "cx_Oracle", "Pydantic", "RBAC Engine"],
    problem:
      "Manual provisioning of merchandising analysts and inventory controllers across separate Oracle schemas took days and introduced permission errors.",
    impact:
      "Reduced user creation time from 48 hours to under 30 seconds with complete role-based segregation of duties (SoD).",
    solution: [
      "Engineered role-template mappings for buyers, allocators, warehouse managers, and finance controllers.",
      "Automated schema grant assignments and dynamic password generation with secure delivery.",
      "Implemented authorization gates ensuring manager approval before high-privilege merchandising access is granted.",
    ],
  },
  {
    id: "ai-rms-user-activation",
    cat: "User Lifecycle Automation",
    title: "RMS User Activation & Security Lifecycle Bot",
    tagline:
      "Autonomous account unlock, password reset, and territory reassignment bot with compliance logging.",
    tech: ["Oracle PL/SQL", "Python", "FastAPI", "Security Auditing", "Telegram / Webhook Alerts"],
    problem:
      "Dormant user lockouts, password expiries, and store territory transfers consumed up to 30% of daily L1 support capacity.",
    impact:
      "Eliminated 98% of manual password and activation tickets; automated de-provisioning based on daily HR exit feeds.",
    solution: [
      "Built an autonomous verification bot that checks requester identity against active HR records.",
      "Safely unlocked accounts and reset credentials using parameterized Oracle PL/SQL bind variables.",
      "Automated transfer of store and territory access groups when employees relocate across UAE & KSA stores.",
    ],
  },
];

export const ROADMAP = [
  { name: "Oracle WMS Architecture (ORWMS)", status: "Mastered", desc: "Receiving, putaway rules, wave picking, cycle counts, cross-docking, and RF gun integration." },
  { name: "RMS, RIM & RESA Integration", status: "Mastered", desc: "Merchandising item masters, sales audits, inventory management, and store replenishment." },
  { name: "Oracle Forms 12c & PL/SQL", status: "Mastered", desc: "Custom Forms development, packages, stored procedures, triggers, cursors, and SQL performance tuning." },
  { name: "High-Volume Retail SLA & RCA", status: "Mastered", desc: "95% 24h festive SLA compliance, root-cause analysis (RCA), and 40 architectural SOPs." },
  { name: "Team Leadership & Mentoring", status: "Mastered", desc: "Led a team of 13 engineers, slashing resolution times by 40% in 6 months." },
  { name: "Tokenization & Context Windows", status: "Mastered", desc: "BPE subword tokens, token IDs, lost-in-the-middle context mitigation." },
  { name: "Vector Math & Dense Embeddings", status: "Mastered", desc: "1536-dim embeddings, cosine similarity vs Euclidean distance, bi-encoder scoring." },
  { name: "Vector Databases & HNSW (Qdrant)", status: "In Progress", desc: "Hierarchical Navigable Small World graphs, ANN similarity search, metadata filters." },
  { name: "RAG & Grounded SOP Retrieval", status: "In Progress", desc: "Recursive text chunking, cross-encoder reranking, anti-hallucination guardrails." },
  { name: "Autonomous Multi-Agent Systems", status: "Next", desc: "Reasoning loop: Plan → Tool Execution → Verification → Deterministic Safe Output." },
];

export const SKILLS = [
  { group: "Retail & Supply Chain", items: "Oracle WMS (ORWMS), RMS, RIM, RESA, RF Gun Scanning, Multi-Warehouse Distribution (13 DCs), Wave Planning, Cycle Counting." },
  { group: "Database & Backend", items: "Oracle Database 11g/12c/19c, PL/SQL (Packages, Stored Procedures, Triggers, Views), SQL, Java basics, Dynamic Query Tuning." },
  { group: "Tools & Forms Development", items: "Oracle Forms Developer 12c, Toad, Oracle SQL Developer, ServiceNow, ManageEngine, OEM, Git." },
  { group: "Operational Leadership", items: "Led 13-member support team, 40% faster resolution, 40 Architecture SOPs, Root Cause Analysis (RCA), ITIL." },
  { group: "AI & Modern Stack", items: "LLM Prompt Engineering, RAG Pipelines, Vector DBs (Qdrant), Python, FastAPI, Semantic Search, Guardrails." },
  { group: "Languages", items: "Tamil (Native), English (Proficient), Hindi (Intermediate)." },
];