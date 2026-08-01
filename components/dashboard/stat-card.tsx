import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  tone?: "default" | "risk" | "safe";
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <div
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            tone === "risk" && "bg-risk/10 text-risk",
            tone === "safe" && "bg-safe/10 text-safe",
            tone === "default" && "bg-signal/10 text-signal"
          )}
        >
          <Icon size={16} />
        </div>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold tabular text-ink">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
