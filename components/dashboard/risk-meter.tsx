import { cn } from "@/lib/utils";

function colorForScore(score: number): string {
  if (score >= 75) return "#FF6B4A";
  if (score >= 55) return "#FF8F5A";
  if (score >= 30) return "#F5B942";
  return "#22C58B";
}

export function RiskMeter({
  score,
  size = 96,
  strokeWidth = 9,
  showLabel = true,
  className,
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  className?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * Math.PI; // half circle
  const clamped = Math.min(100, Math.max(0, score));
  const offset = circumference - (clamped / 100) * circumference;
  const color = colorForScore(clamped);

  return (
    <div
      className={cn("relative inline-flex flex-col items-center", className)}
      role="img"
      aria-label={`Churn risk score ${clamped} out of 100`}
    >
      <svg width={size} height={size / 2 + strokeWidth / 2} viewBox={`0 0 ${size} ${size / 2 + strokeWidth / 2}`}>
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke="#E8EBF0"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
        />
      </svg>
      {showLabel && (
        <div className="absolute bottom-0 flex flex-col items-center">
          <span className="font-mono text-xl font-semibold tabular" style={{ color }}>
            {clamped}
          </span>
        </div>
      )}
    </div>
  );
}
