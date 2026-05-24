import { notFound } from "next/navigation";
import { MetricCard } from "@/components/MetricCard";
import { formatCurrency, formatPercent } from "@/lib/format";
import { getFundDetail } from "@/lib/view-models";

interface PageProps {
  params: Promise<{ code: string }>;
}

export default async function FundDetailPage({ params }: PageProps) {
  const { code } = await params;
  const detail = getFundDetail(code);

  if (!detail) {
    notFound();
  }

  return (
    <>
      <section className="hero">
        <div>
          <p className="label">{detail.fund.code}</p>
          <h1>{detail.fund.name}</h1>
          <p className="muted">经理：{detail.fund.manager} · 最新日期：{detail.metrics.latestDate}</p>
          {detail.fund.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>
        <div className="metric">
          <div className="label">定投模拟收益</div>
          <div className={`value ${detail.dca.totalReturnRate >= 0 ? "positive" : "negative"}`}>{formatPercent(detail.dca.totalReturnRate)}</div>
          <p className="muted">累计投入 {formatCurrency(detail.dca.totalInvested)}，期末市值 {formatCurrency(detail.dca.finalMarketValue)}</p>
        </div>
      </section>

      <section className="grid grid-3">
        <MetricCard label="近 1 月" value={detail.metrics.return1m} />
        <MetricCard label="近 3 月" value={detail.metrics.return3m} />
        <MetricCard label="近 6 月" value={detail.metrics.return6m} />
        <MetricCard label="最大回撤" value={detail.metrics.maxDrawdown} />
        <MetricCard label="年化波动" value={detail.metrics.annualizedVolatility} />
        <MetricCard label="简化夏普" value={detail.metrics.sharpeRatio} mode="number" />
      </section>

      <section className="grid grid-2" style={{ marginTop: 24 }}>
        <div className="card">
          <h2>净值走势</h2>
          <table className="table"><tbody>{detail.records.map((record) => <tr key={record.date}><td>{record.date}</td><td>{record.unitNav.toFixed(4)}</td><td>{formatPercent(detail.returns.find((item) => item.date === record.date)?.returnRate ?? null)}</td></tr>)}</tbody></table>
        </div>
        <div className="card">
          <h2>风险提示</h2>
          {detail.tips.map((tip) => <div className="metric" key={tip.title}><h3 className={tip.level}>{tip.title}</h3><p className="muted">{tip.description}</p></div>)}
        </div>
      </section>
    </>
  );
}
