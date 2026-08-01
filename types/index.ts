export type RiskTier = "critical" | "high" | "medium" | "low";

export type ChurnReason = {
  label: string;
  weight: number; // 0-1, contribution to the score
  detail: string;
};

export type Customer = {
  id: string;
  name: string;
  domain: string;
  plan: "Starter" | "Growth" | "Scale" | "Enterprise";
  arr: number;
  seats: number;
  owner: string;
  churnProbability: number; // 0-100
  riskTier: RiskTier;
  arrAtRisk: number;
  reasons: ChurnReason[];
  lastActive: string; // ISO date
  trend: number[]; // last 8 weeks of risk score, 0-100
  npsScore: number | null;
  createdAt: string;
};

export type ActionType =
  | "email"
  | "whatsapp"
  | "discount"
  | "support_escalation"
  | "csm_task";

export type ActionStatus = "recommended" | "queued" | "sent" | "completed" | "failed";

export type RetentionAction = {
  id: string;
  customerId: string;
  customerName: string;
  type: ActionType;
  title: string;
  description: string;
  status: ActionStatus;
  impactEstimate: number; // estimated ARR saved
  createdAt: string;
  completedAt: string | null;
  outcome: "retained" | "churned" | "pending" | null;
};

export type RecommendedPlaybook = {
  id: string;
  title: string;
  rationale: string;
  actions: ActionType[];
  confidence: number; // 0-100
};
