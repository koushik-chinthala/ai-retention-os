import { cn } from "@/lib/utils";

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        <path
          d="M13 2 A11 11 0 0 1 24 13"
          stroke="#FF6B4A"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M13 2 A11 11 0 0 0 2 13"
          stroke="#3454FF"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="13" cy="13" r="4" fill={dark ? "#0B1220" : "#F7F8FB"} />
      </svg>
      <span className={cn("font-display text-[15px] font-semibold leading-none", dark ? "text-ink" : "text-white")}>
        Retention<span className="text-signal-soft">OS</span>
      </span>
    </div>
  );
}
