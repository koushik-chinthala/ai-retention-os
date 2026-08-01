"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, MessageCircle, Tag, LifeBuoy, ClipboardList, Workflow, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/dashboard/empty-state";
import { formatFullCurrency } from "@/lib/utils";
import type { ActionType, RetentionAction } from "@/types";

const iconByType: Record<ActionType, LucideIcon> = {
  email: Mail,
  whatsapp: MessageCircle,
  discount: Tag,
  support_escalation: LifeBuoy,
  csm_task: ClipboardList,
};

export default function AutomationsPage() {
  const [data, setData] = useState<RetentionAction[] | null>(null);

  useEffect(() => {
    fetch("/api/actions")
      .then((res) => res.json())
      .then((json) => setData(json.actions));
  }, []);

  if (data === null) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
      </div>
    );
  }

  const retained = data.filter((a) => a.outcome === "retained");
  const churned = data.filter((a) => a.outcome === "churned");
  const pending = data.filter((a) => a.outcome === "pending" || a.outcome === null);
  const retentionRate = retained.length + churned.length > 0
    ? Math.round((retained.length / (retained.length + churned.length)) * 100)
    : null;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="p-5">
          <p className="text-sm text-slate-400">Retained after action</p>
          <p className="mt-2 font-display text-2xl font-semibold text-safe">{retained.length}</p>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <p className="text-sm text-slate-400">Churned despite action</p>
          <p className="mt-2 font-display text-2xl font-semibold text-risk">{churned.length}</p>
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <p className="text-sm text-slate-400">Save rate</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink">
            {retentionRate !== null ? `${retentionRate}%` : "—"}
          </p>
        </CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All automation activity</CardTitle>
          <CardDescription>Every action taken across your portfolio, most recent first</CardDescription>
        </CardHeader>
        <CardContent>
          {data.length === 0 ? (
            <EmptyState
              icon={Workflow}
              title="No automations run yet"
              body="Once accounts are scored, recommended playbooks will appear on each customer page — trigger one to see it here."
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.map((a) => {
                const Icon = iconByType[a.type];
                return (
                  <li key={a.id} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-signal/10 text-signal">
                        <Icon size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink">{a.title}</p>
                        <Link href={`/dashboard/customers/${a.customerId}`} className="text-xs text-slate-400 hover:text-signal">
                          {a.customerName}
                        </Link>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="hidden font-mono text-xs text-slate-400 tabular sm:block">
                        {formatFullCurrency(a.impactEstimate)}
                      </span>
                      <OutcomeBadge status={a.status} outcome={a.outcome} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function OutcomeBadge({ status, outcome }: { status: string; outcome: string | null }) {
  if (outcome === "retained") return <span className="rounded-full bg-safe/10 px-2.5 py-1 text-xs font-medium text-safe">Retained</span>;
  if (outcome === "churned") return <span className="rounded-full bg-risk/10 px-2.5 py-1 text-xs font-medium text-risk">Churned</span>;
  return <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-500">{status}</span>;
}
