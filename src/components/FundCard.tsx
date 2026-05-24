import Link from "next/link";
import { formatPercent } from "@/lib/format";
import type { Fund, FundMetrics, RiskTip } from "@/types/fund";

interface FundCardProps {
  fund: Fund;
  metrics: FundMetrics;
  tips: RiskTip[];
}

export function FundCard({ fund, metrics, tips }: FundCardProps) {
  return (
    <article className="card">
      <div className="label">{fund.code}</div>
      <h3>{fund.name}</h3>
      <p className="muted">经理：{fund.manager}</p>
      <div>
        {fund.tags.map((tag) => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
      </div>
      <div className="grid grid-3" style={{ marginTop: 16 }}>
        <div className="metric"><div className="label">最新净值</div><div className="value">{metrics.latestNav.toFixed(3)}</div></div>
        <div className="metric"><div className="label">近 3 月</div><div className="value positive">{formatPercent(metrics.return3m)}</div></div>
        <div className="metric"><div className="label">最大回撤</div><div className="value negative">{formatPercent(metrics.maxDrawdown)}</div></div>
      </div>
      <p className={tips[0]?.level ?? "info"} style={{ marginTop: 16 }}>{tips[0]?.title}</p>
      <Link href={`/funds/${fund.code}`} className="button">查看详情</Link>
    </article>
  );
}
