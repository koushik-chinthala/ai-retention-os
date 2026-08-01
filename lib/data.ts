import type { Customer, RetentionAction, RiskTier, RecommendedPlaybook } from "@/types";

function tierFromScore(score: number): RiskTier {
  if (score >= 75) return "critical";
  if (score >= 55) return "high";
  if (score >= 30) return "medium";
  return "low";
}

function trend(end: number, volatility: number): number[] {
  const points: number[] = [];
  let v = Math.max(5, end - volatility * 4);
  for (let i = 0; i < 8; i++) {
    v += (Math.random() - 0.35) * volatility;
    v = Math.min(98, Math.max(3, v));
    points.push(Math.round(v));
  }
  points[points.length - 1] = end;
  return points;
}

const rawCustomers: Omit<Customer, "riskTier" | "trend" | "arrAtRisk">[] = [
  {
    id: "cus_001",
    name: "Northwind Analytics",
    domain: "northwindanalytics.com",
    plan: "Scale",
    arr: 84000,
    seats: 42,
    owner: "Priya Menon",
    churnProbability: 87,
    reasons: [
      { label: "Login frequency down 61%", weight: 0.38, detail: "Weekly active seats fell from 31 to 12 over the last 30 days." },
      { label: "Support ticket sentiment negative", weight: 0.29, detail: "Last 3 tickets flagged frustrated tone, unresolved for 5+ days." },
      { label: "No exec sponsor engagement", weight: 0.2, detail: "Champion (VP Ops) has not opened product or emails in 21 days." },
      { label: "Renewal in 34 days", weight: 0.13, detail: "Contract auto-renew window opens without a QBR scheduled." },
    ],
    lastActive: "2026-07-27",
    npsScore: 3,
    createdAt: "2024-02-11",
  },
  {
    id: "cus_002",
    name: "Fernhollow Robotics",
    domain: "fernhollow.io",
    plan: "Enterprise",
    arr: 214000,
    seats: 130,
    owner: "Marcus Webb",
    churnProbability: 74,
    reasons: [
      { label: "Key integration failing silently", weight: 0.34, detail: "Salesforce sync has errored on 6 of the last 10 runs." },
      { label: "Budget freeze signal", weight: 0.27, detail: "Champion mentioned Q3 spend review in last support thread." },
      { label: "Usage concentrated in 1 team", weight: 0.24, detail: "82% of activity comes from a single team; rollout stalled." },
      { label: "Slower support response acceptance", weight: 0.15, detail: "CSAT on last 2 tickets dropped from 4.8 to 3.1." },
    ],
    lastActive: "2026-07-29",
    npsScore: 5,
    createdAt: "2023-08-02",
  },
  {
    id: "cus_003",
    name: "Solace Health Systems",
    domain: "solacehealth.com",
    plan: "Growth",
    arr: 46000,
    seats: 18,
    owner: "Priya Menon",
    churnProbability: 68,
    reasons: [
      { label: "Feature usage narrowed", weight: 0.31, detail: "Only using 2 of 9 core modules, down from 5 six months ago." },
      { label: "Competitor evaluation detected", weight: 0.3, detail: "Champion's email signature changed domain-adjacent tooling mentioned in a ticket." },
      { label: "Invoice dispute open", weight: 0.22, detail: "Billing team flagged a disputed overage charge, unresolved 12 days." },
      { label: "No new seats added in 2 quarters", weight: 0.17, detail: "Expansion motion has stalled since Q1." },
    ],
    lastActive: "2026-07-30",
    npsScore: 4,
    createdAt: "2024-06-19",
  },
  {
    id: "cus_004",
    name: "Baymark Logistics",
    domain: "baymarklogistics.com",
    plan: "Scale",
    arr: 61000,
    seats: 27,
    owner: "Dan Ostrowski",
    churnProbability: 52,
    reasons: [
      { label: "Onboarding stalled", weight: 0.36, detail: "3 of 5 onboarding milestones incomplete after 45 days." },
      { label: "Admin turnover", weight: 0.28, detail: "Primary account admin left the company 2 weeks ago, no replacement set." },
      { label: "Support volume spike", weight: 0.21, detail: "9 tickets in 2 weeks vs. a 2-ticket monthly average." },
      { label: "Low NPS", weight: 0.15, detail: "Last survey response scored 6/10." },
    ],
    lastActive: "2026-07-31",
    npsScore: 6,
    createdAt: "2024-11-04",
  },
  {
    id: "cus_005",
    name: "Ledger & Vine",
    domain: "ledgerandvine.co",
    plan: "Starter",
    arr: 14400,
    seats: 6,
    owner: "Dan Ostrowski",
    churnProbability: 41,
    reasons: [
      { label: "Trial-to-paid conversion friction", weight: 0.4, detail: "Team upgraded but hasn't invited new seats in 60 days." },
      { label: "Low feature depth", weight: 0.33, detail: "Using only the reporting module; automation unused." },
      { label: "Price sensitivity flagged", weight: 0.27, detail: "Asked about downgrade options during last support chat." },
    ],
    lastActive: "2026-07-28",
    npsScore: 7,
    createdAt: "2025-01-22",
  },
  {
    id: "cus_006",
    name: "Cobalt Freight Exchange",
    domain: "cobaltfreight.com",
    plan: "Growth",
    arr: 38000,
    seats: 15,
    owner: "Marcus Webb",
    churnProbability: 22,
    reasons: [
      { label: "Seasonal dip in usage", weight: 0.5, detail: "Usage typically dips 15-20% in late July, consistent with prior years." },
      { label: "Single champion dependency", weight: 0.3, detail: "One power user drives 60% of activity; healthy but concentrated." },
      { label: "No recent expansion", weight: 0.2, detail: "Flat seat count for 4 months." },
    ],
    lastActive: "2026-07-31",
    npsScore: 8,
    createdAt: "2023-12-10",
  },
  {
    id: "cus_007",
    name: "Harborlight Insurance",
    domain: "harborlightinsurance.com",
    plan: "Enterprise",
    arr: 168000,
    seats: 95,
    owner: "Priya Menon",
    churnProbability: 18,
    reasons: [
      { label: "Healthy multi-team adoption", weight: 0.4, detail: "Active usage across 6 departments, up from 4 last quarter." },
      { label: "High support satisfaction", weight: 0.35, detail: "Average CSAT of 4.9 across last 12 tickets." },
      { label: "Renewal 210 days out", weight: 0.25, detail: "No near-term contract pressure." },
    ],
    lastActive: "2026-07-31",
    npsScore: 9,
    createdAt: "2022-05-14",
  },
  {
    id: "cus_008",
    name: "Prairie & Finch Retail",
    domain: "prairieandfinch.com",
    plan: "Growth",
    arr: 29000,
    seats: 12,
    owner: "Dan Ostrowski",
    churnProbability: 63,
    reasons: [
      { label: "Data export spike", weight: 0.37, detail: "Bulk exported customer records twice in the last 10 days." },
      { label: "Cancelled scheduled QBR", weight: 0.31, detail: "Champion declined the last two quarterly review invites." },
      { label: "Declining login streak", weight: 0.32, detail: "No admin login in 9 days, down from a daily habit." },
    ],
    lastActive: "2026-07-22",
    npsScore: 4,
    createdAt: "2024-09-30",
  },
];

export const customers: Customer[] = rawCustomers.map((c) => ({
  ...c,
  riskTier: tierFromScore(c.churnProbability),
  arrAtRisk: Math.round(c.arr * (c.churnProbability / 100)),
  trend: trend(c.churnProbability, 14),
}));

export const playbooksByCustomer: Record<string, RecommendedPlaybook[]> = {
  cus_001: [
    {
      id: "pb_001a",
      title: "Executive re-engagement sequence",
      rationale: "Champion has gone dark and renewal is under 5 weeks out. Re-establishing exec contact is the highest-leverage move available.",
      actions: ["email", "csm_task"],
      confidence: 82,
    },
    {
      id: "pb_001b",
      title: "Usage recovery nudge",
      rationale: "Seat activity dropped sharply. A targeted walkthrough for lapsed seats often restores habitual use within 2 weeks.",
      actions: ["email", "whatsapp"],
      confidence: 64,
    },
  ],
  cus_002: [
    {
      id: "pb_002a",
      title: "Technical trust repair",
      rationale: "The failing Salesforce sync is likely driving the budget conversation. Fixing it removes the trigger before finance gets involved.",
      actions: ["support_escalation", "csm_task"],
      confidence: 76,
    },
  ],
  cus_003: [
    {
      id: "pb_003a",
      title: "Competitive save offer",
      rationale: "Early signals of an active evaluation. A time-boxed incentive paired with a value review can reset the conversation.",
      actions: ["discount", "email"],
      confidence: 58,
    },
  ],
  cus_004: [
    {
      id: "pb_004a",
      title: "Onboarding rescue",
      rationale: "New admin needed after the account owner's departure. Assign a CSM task to re-establish onboarding momentum this week.",
      actions: ["csm_task", "whatsapp"],
      confidence: 71,
    },
  ],
  cus_005: [
    {
      id: "pb_005a",
      title: "Feature depth campaign",
      rationale: "Account is priced-out relative to perceived value. Showing automation ROI usually outperforms a discount here.",
      actions: ["email"],
      confidence: 55,
    },
  ],
  cus_008: [
    {
      id: "pb_008a",
      title: "Data export follow-up",
      rationale: "Bulk exports plus a declined QBR is a classic pre-churn pattern. Direct outreach within 48 hours materially changes outcomes.",
      actions: ["whatsapp", "csm_task"],
      confidence: 69,
    },
  ],
};

export const actions: RetentionAction[] = [
  {
    id: "act_1001",
    customerId: "cus_001",
    customerName: "Northwind Analytics",
    type: "email",
    title: "Exec re-engagement email to VP Ops",
    description: "Personalized note referencing Q2 usage drop, offering a 15-minute renewal check-in.",
    status: "sent",
    impactEstimate: 31000,
    createdAt: "2026-07-29T09:14:00Z",
    completedAt: "2026-07-29T09:14:00Z",
    outcome: "pending",
  },
  {
    id: "act_1002",
    customerId: "cus_002",
    customerName: "Fernhollow Robotics",
    type: "support_escalation",
    title: "Escalated Salesforce sync failure to engineering",
    description: "P1 escalation opened; root cause identified as an expired OAuth token on their side.",
    status: "completed",
    impactEstimate: 58000,
    createdAt: "2026-07-24T14:02:00Z",
    completedAt: "2026-07-26T11:40:00Z",
    outcome: "retained",
  },
  {
    id: "act_1003",
    customerId: "cus_008",
    customerName: "Prairie & Finch Retail",
    type: "whatsapp",
    title: "WhatsApp check-in after declined QBR",
    description: "Automated message to admin asking if scheduling is the blocker, with a 1-click reschedule link.",
    status: "sent",
    impactEstimate: 18000,
    createdAt: "2026-07-23T08:30:00Z",
    completedAt: "2026-07-23T08:30:00Z",
    outcome: "pending",
  },
  {
    id: "act_1004",
    customerId: "cus_005",
    customerName: "Ledger & Vine",
    type: "discount",
    title: "10% loyalty discount offered on annual renewal",
    description: "Auto-generated offer tied to detected price sensitivity in support transcript.",
    status: "completed",
    impactEstimate: 4200,
    createdAt: "2026-07-18T16:20:00Z",
    completedAt: "2026-07-20T10:05:00Z",
    outcome: "retained",
  },
  {
    id: "act_1005",
    customerId: "cus_004",
    customerName: "Baymark Logistics",
    type: "csm_task",
    title: "CSM task: re-establish onboarding owner",
    description: "Assigned to Dan Ostrowski — identify new admin and restart onboarding checklist.",
    status: "queued",
    impactEstimate: 22000,
    createdAt: "2026-07-31T07:00:00Z",
    completedAt: null,
    outcome: null,
  },
  {
    id: "act_1006",
    customerId: "cus_006",
    customerName: "Cobalt Freight Exchange",
    type: "email",
    title: "Seasonal usage dip reassurance note",
    description: "Low-priority informational email; no action required based on historical seasonality pattern.",
    status: "completed",
    impactEstimate: 0,
    createdAt: "2026-07-15T12:00:00Z",
    completedAt: "2026-07-15T12:00:00Z",
    outcome: "retained",
  },
  {
    id: "act_1007",
    customerId: "cus_003",
    customerName: "Solace Health Systems",
    type: "discount",
    title: "Competitive save offer — 2 seats free for 6 months",
    description: "Generated after competitor evaluation signal detected in support thread mention.",
    status: "failed",
    impactEstimate: 27000,
    createdAt: "2026-07-10T09:00:00Z",
    completedAt: "2026-07-11T09:00:00Z",
    outcome: "churned",
  },
];

export function getCustomer(id: string): Customer | undefined {
  return customers.find((c) => c.id === id);
}

export function getActionsForCustomer(id: string): RetentionAction[] {
  return actions.filter((a) => a.customerId === id);
}

export function totalArrAtRisk(): number {
  return customers.reduce((sum, c) => sum + c.arrAtRisk, 0);
}

export function portfolioArr(): number {
  return customers.reduce((sum, c) => sum + c.arr, 0);
}

export function countByTier(tier: RiskTier): number {
  return customers.filter((c) => c.riskTier === tier).length;
}

export function retainedSavedArr(): number {
  return actions
    .filter((a) => a.outcome === "retained")
    .reduce((sum, a) => sum + a.impactEstimate, 0);
}
