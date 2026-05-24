import { formatPercent } from "@/lib/format";

interface MetricCardProps {
  label: string;
  value: number | null;
  mode?: "percent" | "number";
}

export function MetricCard({ label, value, mode = "percent" }: MetricCardProps) {
  const text = mode === "percent" ? formatPercent(value) : value?.toFixed(2) ?? "暂无";
  const tone = value !== null && value < 0 ? "negative" : "positive";

  return (
    <div className="metric">
      <div className="label">{label}</div>
      <div className={`value ${mode === "percent" ? tone : ""}`}>{text}</div>
    </div>
  );
}
