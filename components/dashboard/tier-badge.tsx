import { Badge } from "@/components/ui/badge";
import type { RiskTier } from "@/types";

const tierMeta: Record<RiskTier, { label: string; variant: "critical" | "high" | "medium" | "low" }> = {
  critical: { label: "Critical", variant: "critical" },
  high: { label: "High", variant: "high" },
  medium: { label: "Medium", variant: "medium" },
  low: { label: "Low", variant: "low" },
};

export function TierBadge({ tier }: { tier: RiskTier }) {
  const meta = tierMeta[tier];
  return <Badge variant={meta.variant}>{meta.label} risk</Badge>;
}
