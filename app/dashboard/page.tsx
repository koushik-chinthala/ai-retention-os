import Link from "next/link";
import {
  customers,
  actions,
  totalArrAtRisk,
  portfolioArr,
  countByTier,
  retainedSavedArr,
} from "@/lib/data";
import { formatCurrency, formatFullCurrency } from "@/lib/utils";
import { StatCard } from "@/components/dashboard/stat-card";
import { RiskMeter } from "@/components/dashboard/risk-meter";
import { TierBadge } from "@/components/dashboard/tier-badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, DollarSign, ShieldCheck, TrendingDown } from "lucide-react";

export default function DashboardOverviewPage() {
  const topAtRisk = [...customers].sort((a, b) => b.arrAtRisk - a.arrAtRisk).slice(0, 5);
  const recentActions = [...actions]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="ARR at risk"
          value={formatFullCurrency(totalArrAtRisk())}
          hint={`${formatFullCurrency(portfolioArr())} total portfolio ARR`}
          icon={AlertTriangle}
          tone="risk"
        />
        <StatCard
          label="Critical accounts"
          value={String(countByTier("critical"))}
          hint={`${countByTier("high")} more at high risk`}
          icon={TrendingDown}
          tone="risk"
        />
        <StatCard
          label="ARR saved this quarter"
          value={formatFullCurrency(retainedSavedArr())}
          hint="From completed retention actions"
          icon={ShieldCheck}
          tone="safe"
        />
        <StatCard
          label="Tracked accounts"
          value={String(customers.length)}
          hint="Scored daily"
          icon={DollarSign}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Highest ARR at risk</CardTitle>
              <CardDescription>Accounts to prioritize this week</CardDescription>
            </div>
            <Link href="/dashboard/customers" className="text-sm font-medium text-signal">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-1">
            {topAtRisk.map((c) => (
              <Link
                key={c.id}
                href={`/dashboard/customers/${c.id}`}
                className="flex items-center justify-between gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <RiskMeter score={c.churnProbability} size={48} strokeWidth={5} />
                  <div>
                    <p className="text-sm font-medium text-ink">{c.name}</p>
                    <p className="text-xs text-slate-400">{c.reasons[0]?.label}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <TierBadge tier={c.riskTier} />
                  <span className="w-20 text-right font-mono text-sm font-semibold text-risk tabular">
                    {formatCurrency(c.arrAtRisk)}
                  </span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent retention actions</CardTitle>
            <CardDescription>What the system has done lately</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActions.map((a) => (
              <div key={a.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 p-3">
                <div>
                  <p className="text-sm font-medium text-ink">{a.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{a.customerName}</p>
                </div>
                <OutcomePill status={a.status} outcome={a.outcome} />
              </div>
            ))}
            <Link
              href="/dashboard/automations"
              className="block pt-1 text-center text-sm font-medium text-signal"
            >
              View all activity
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function OutcomePill({ status, outcome }: { status: string; outcome: string | null }) {
  if (outcome === "retained") {
    return <span className="shrink-0 rounded-full bg-safe/10 px-2.5 py-1 text-xs font-medium text-safe">Retained</span>;
  }
  if (outcome === "churned") {
    return <span className="shrink-0 rounded-full bg-risk/10 px-2.5 py-1 text-xs font-medium text-risk">Churned</span>;
  }
  return <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 capitalize">{status}</span>;
}
