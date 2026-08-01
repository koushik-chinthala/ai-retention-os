"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { formatFullCurrency } from "@/lib/utils";
import { Mail, MessageCircle, Tag, LifeBuoy, ClipboardList, Check, Loader2, type LucideIcon } from "lucide-react";
import type { ActionType, RecommendedPlaybook } from "@/types";

const iconByType: Record<ActionType, LucideIcon> = {
  email: Mail,
  whatsapp: MessageCircle,
  discount: Tag,
  support_escalation: LifeBuoy,
  csm_task: ClipboardList,
};

export function PlaybookCard({ customerId, playbook }: { customerId: string; playbook: RecommendedPlaybook }) {
  const router = useRouter();
  const [triggered, setTriggered] = useState<ActionType[]>([]);
  const [loading, setLoading] = useState<ActionType | null>(null);

  async function trigger(type: ActionType) {
    setLoading(type);
    try {
      const res = await fetch("/api/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId, type, description: `Triggered from "${playbook.title}" playbook.` }),
      });
      if (res.ok) {
        setTriggered((prev) => [...prev, type]);
        router.refresh();
      }
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-100 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-sm font-semibold text-ink">{playbook.title}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{playbook.rationale}</p>
        </div>
        <div className="shrink-0 rounded-full bg-signal/10 px-2.5 py-1 text-center">
          <p className="font-mono text-xs font-semibold text-signal tabular">{playbook.confidence}%</p>
          <p className="text-[10px] text-signal/70">confidence</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {playbook.actions.map((type) => {
          const Icon = iconByType[type];
          const isTriggered = triggered.includes(type);
          return (
            <Button
              key={type}
              size="sm"
              variant={isTriggered ? "subtle" : "outline"}
              disabled={loading === type || isTriggered}
              onClick={() => trigger(type)}
            >
              {loading === type ? (
                <Loader2 size={14} className="animate-spin" />
              ) : isTriggered ? (
                <Check size={14} />
              ) : (
                <Icon size={14} />
              )}
              {isTriggered ? "Triggered" : actionLabel(type)}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

function actionLabel(type: ActionType): string {
  switch (type) {
    case "email": return "Send email";
    case "whatsapp": return "Send WhatsApp";
    case "discount": return "Offer discount";
    case "support_escalation": return "Escalate to support";
    case "csm_task": return "Assign CSM task";
  }
}
