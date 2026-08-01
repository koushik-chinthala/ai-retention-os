import { RiskMeter } from "@/components/dashboard/risk-meter";
import { formatCurrency } from "@/lib/utils";

const feed = [
  { name: "Northwind Analytics", reason: "Login frequency down 61%", score: 87, arr: 84000 },
  { name: "Fernhollow Robotics", reason: "Integration failing silently", score: 74, arr: 214000 },
  { name: "Solace Health Systems", reason: "Competitor evaluation detected", score: 68, arr: 46000 },
  { name: "Prairie & Finch Retail", reason: "Cancelled scheduled QBR", score: 63, arr: 29000 },
];

export function RiskFeed() {
  return (
    <div className="w-full rounded-3xl border border-white/10 bg-ink-soft/60 p-2 shadow-2xl backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse-slow rounded-full bg-risk" />
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Live risk feed
          </span>
        </div>
        <span className="font-mono text-xs text-slate-500">Updated just now</span>
      </div>
      <div className="flex flex-col gap-1.5 p-2">
        {feed.map((item, i) => (
          <div
            key={item.name}
            className="animate-rise flex items-center justify-between gap-4 rounded-2xl bg-ink px-4 py-3"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div className="flex items-center gap-3">
              <RiskMeter score={item.score} size={52} strokeWidth={5} />
              <div>
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="text-xs text-slate-400">{item.reason}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm font-semibold text-risk-soft">
                {formatCurrency(item.arr)}
              </p>
              <p className="text-[11px] text-slate-500">ARR at risk</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
