"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RiskMeter } from "@/components/dashboard/risk-meter";
import { TierBadge } from "@/components/dashboard/tier-badge";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, initials } from "@/lib/utils";
import type { Customer, RiskTier } from "@/types";

const tiers: { value: RiskTier | "all"; label: string }[] = [
  { value: "all", label: "All accounts" },
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function CustomersPage() {
  const [data, setData] = useState<Customer[] | null>(null);
  const [tier, setTier] = useState<RiskTier | "all">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (tier !== "all") params.set("tier", tier);
    if (query) params.set("q", query);

    const timeout = setTimeout(() => {
      fetch(`/api/customers?${params.toString()}`, { signal: controller.signal })
        .then((res) => res.json())
        .then((json) => setData(json.customers))
        .catch(() => {});
    }, 200);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [tier, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
          <Input
            placeholder="Search by name or domain…"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {tiers.map((t) => (
            <Button
              key={t.value}
              size="sm"
              variant={tier === t.value ? "primary" : "outline"}
              onClick={() => setTier(t.value)}
            >
              {t.label}
            </Button>
          ))}
        </div>
      </div>

      {data === null && (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-xl" />
          ))}
        </div>
      )}

      {data !== null && data.length === 0 && (
        <EmptyState
          icon={Users}
          title="No accounts match this filter"
          body="Try a different risk tier or clear your search — or check back after the next daily scoring run."
          action={
            <Button variant="outline" size="sm" onClick={() => { setTier("all"); setQuery(""); }}>
              Clear filters
            </Button>
          }
        />
      )}

      {data !== null && data.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50/60 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Account</th>
                <th className="px-5 py-3 font-medium">Plan</th>
                <th className="px-5 py-3 font-medium">Risk</th>
                <th className="px-5 py-3 font-medium">ARR at risk</th>
                <th className="px-5 py-3 font-medium">Owner</th>
                <th className="px-5 py-3 font-medium">Last active</th>
              </tr>
            </thead>
            <tbody>
              {data.map((c) => (
                <tr key={c.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                  <td className="px-5 py-3">
                    <Link href={`/dashboard/customers/${c.id}`} className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500">
                        {initials(c.name)}
                      </div>
                      <div>
                        <p className="font-medium text-ink">{c.name}</p>
                        <p className="text-xs text-slate-400">{c.domain}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-slate-500">{c.plan}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <RiskMeter score={c.churnProbability} size={36} strokeWidth={4} showLabel={false} />
                      <div>
                        <p className="font-mono text-sm font-semibold tabular text-ink">{c.churnProbability}%</p>
                        <TierBadge tier={c.riskTier} />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-mono font-medium text-risk tabular">{formatCurrency(c.arrAtRisk)}</td>
                  <td className="px-5 py-3 text-slate-500">{c.owner}</td>
                  <td className="px-5 py-3 text-slate-400">{new Date(c.lastActive).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
