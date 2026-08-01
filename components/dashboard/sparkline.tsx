export function Sparkline({ points, width = 200, height = 48 }: { points: number[]; width?: number; height?: number }) {
  const max = 100;
  const min = 0;
  const step = width / (points.length - 1);
  const coords = points.map((p, i) => {
    const x = i * step;
    const y = height - ((p - min) / (max - min)) * height;
    return `${x},${y}`;
  });
  const rising = points[points.length - 1] > points[0];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke={rising ? "#FF6B4A" : "#22C58B"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={(points.length - 1) * step}
        cy={height - ((points[points.length - 1] - min) / (max - min)) * height}
        r={3.5}
        fill={rising ? "#FF6B4A" : "#22C58B"}
      />
    </svg>
  );
}
