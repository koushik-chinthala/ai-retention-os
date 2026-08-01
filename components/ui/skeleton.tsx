import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse-slow rounded-lg bg-slate-100", className)}
      aria-hidden="true"
    />
  );
}
