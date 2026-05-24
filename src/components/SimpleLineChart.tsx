interface Point {
  date: string;
  value: number;
}

interface SimpleLineChartProps {
  points: Point[];
  valueLabel: string;
}

export function SimpleLineChart({ points, valueLabel }: SimpleLineChartProps) {
  if (points.length === 0) {
    return <p className="muted">暂无图表数据</p>;
  }

  const width = 720;
  const height = 240;
  const padding = 24;
  const values = points.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const coordinates = points.map((point, index) => {
    const x = padding + (index / Math.max(points.length - 1, 1)) * (width - padding * 2);
    const y = height - padding - ((point.value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={valueLabel} style={{ width: "100%" }}>
        <polyline fill="none" points={coordinates.join(" ")} stroke="#243b73" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </svg>
      <p className="label">{points[0].date} 至 {points.at(-1)?.date} · {valueLabel}</p>
    </div>
  );
}
