import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getCustomer, getActionsForCustomer, playbooksByCustomer } from "@/lib/data";
import { formatFullCurrency, initials } from "@/lib/utils";
import { RiskMeter } from "@/components/dashboard/risk-meter";
import { TierBadge } from "@/components/dashboard/tier-badge";
import { Sparkline } from "@/components/dashboard/sparkline";
import { PlaybookCard } from "@/components/dashboard/playbook-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Sparkles } from "lucide-react";

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  const customer = getCustomer(params.id);
  if (!customer) notFound();

  const history = getActionsForCustomer(customer.id);
  const playbooks = playbooksByCustomer[customer.id] ?? [];

  return (
    <div className="space-y-6">
      <Link href="/dashboard/customers" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-ink">
        <ChevronLeft size={16} /> Back to customers
      </Link>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <Card className="flex-1">
          <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-base font-semibold text-slate-500">
                {initials(customer.name)}
              </div>
              <div>
                <h1 className="font-display text-xl font-semibold text-ink">{customer.name}</h1>
                <p className="text-sm text-slate-400">{customer.domain} · {customer.plan} plan · {customer.seats} seats</p>
                <div className="mt-2"><TierBadge tier={customer.riskTier} /></div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Account ARR</p>
                <p className="font-mono text-lg font-semibold text-ink tabular">{formatFullCurrency(customer.arr)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">ARR at risk</p>
                <p className="font-mono text-lg font-semibold text-risk tabular">{formatFullCurrency(customer.arrAtRisk)}</p>
              </div>
              <RiskMeter score={customer.churnProbability} size={88} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Why this account is at risk</CardTitle>
            <CardDescription>Ranked by contribution to the score</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {customer.reasons.map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-sm">
                  <p className="font-medium text-ink">{r.label}</p>
                  <p className="font-mono text-xs text-slate-400 tabular">{Math.round(r.weight * 100)}%</p>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-risk" style={{ width: `${r.weight * 100}%` }} />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{r.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>8-week risk trend</CardTitle>
            <CardDescription>Churn probability over time</CardDescription>
          </CardHeader>
          <CardContent>
            <Sparkline points={customer.trend} width={480} height={100} />
            <div className="mt-2 flex justify-between text-xs text-slate-400">
              <span>8 weeks ago</span>
              <span>This week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recommended playbooks</CardTitle>
          <CardDescription>Generated from this account's specific risk reasons</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {playbooks.length > 0 ? (
            playbooks.map((pb) => <PlaybookCard key={pb.id} customerId={customer.id} playbook={pb} />)
          ) : (
            <EmptyState
              icon={Sparkles}
              title="No playbook needed right now"
              body="This account's risk profile doesn't currently match a recommended playbook. It will be reassessed at the next daily scoring run."
            />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Action history</CardTitle>
          <CardDescription>Every retention action taken on this account</CardDescription>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="No actions taken yet"
              body="Trigger a playbook above to start this account's retention history."
            />
          ) : (
            <ul className="space-y-3">
              {history.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-3.5">
                  <div>
                    <p className="text-sm font-medium text-ink">{a.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {new Date(a.createdAt).toLocaleDateString()} · {formatFullCurrency(a.impactEstimate)} estimated impact
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-500">
                    {a.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
