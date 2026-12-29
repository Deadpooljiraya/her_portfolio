export interface ImpactPanel {
  title: string;
  tagline: string;
  description: string;
  metric: string;
  metricLabel: string;
  points: string[];
  accent: "blue" | "royal" | "sky" | "green";
}

export const IMPACT_PANELS: ImpactPanel[] = [
  {
    title: "Delivery",
    tagline: "Change requests",
    description:
      "Customising Oracle Forms and PL/SQL procedures to match business specifications, with test cases and documentation for every release.",
    metric: "50",
    metricLabel: "change requests deployed in 1 year",
    points: [
      "Oracle Forms customised to business specifications",
      "Stored procedures, functions and packages in PL/SQL",
      "Test cases and supporting documents for each CR",
    ],
    accent: "blue",
  },
  {
    title: "Automation",
    tagline: "Scheduled PL/SQL jobs",
    description:
      "Routine database tasks moved from manual runs to scheduled batches, reducing repeat tickets and manual intervention.",
    metric: "25%",
    metricLabel: "ticket volume reduction in six months",
    points: [
      "15 PL/SQL jobs automated at fixed frequencies",
      "Scripting for routine database tasks",
      "Higher team productivity, less manual work",
    ],
    accent: "green",
  },
  {
    title: "Leadership",
    tagline: "Team of 13",
    description:
      "Leading a team through ticket management and process improvement, with clear ownership and documented ways of working.",
    metric: "40%",
    metricLabel: "faster ticket resolution in six months",
    points: [
      "Led a team of 13 across ticket management",
      "40 SOPs covering architecture, functional flows and processes",
      "Ticket lifecycle managed in ServiceNow and ManageEngine",
    ],
    accent: "royal",
  },
  {
    title: "Responsiveness",
    tagline: "Critical retail periods",
    description:
      "Quick, dependable resolution during festive shopping events across a project spanning 13 warehouses in the Middle East.",
    metric: "95%",
    metricLabel: "of client tickets resolved within 24 hours",
    points: [
      "Three major UAE retail projects",
      "End-to-end supply chain support, receiving to shipping",
      "Workarounds and defect fixes for critical issues",
    ],
    accent: "sky",
  },
];