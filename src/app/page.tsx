import Link from "next/link";
import { FundCard } from "@/components/FundCard";
import { formatCurrency, formatPercent } from "@/lib/format";
import { getFundCards, getPortfolioView } from "@/lib/view-models";

export default function Home() {
  const fundCards = getFundCards();
  const portfolio = getPortfolioView();
  const watched = fundCards.filter(({ fund }) => fund.watched);
  const riskTips = fundCards.flatMap(({ fund, tips }) => tips.map((tip) => ({ fund, tip })));

  return (
    <>
      <section className="hero">
        <div>
          <p className="label">个人基金分析 MVP</p>
          <h1>用净值、回撤、波动和持仓收益辅助判断基金风险。</h1>
          <p className="muted">当前版本使用示例数据和 CSV 手动导入预览，不构成投资建议。</p>
          <div className="nav-links" style={{ marginTop: 18 }}>
            <Link href="/funds">查看基金池</Link>
            <Link href="/import">导入净值 CSV</Link>
          </div>
        </div>
        <div className="grid">
          <div className="metric"><div className="label">持仓市值</div><div className="value">{formatCurrency(portfolio.summary.marketValue)}</div></div>
          <div className="metric"><div className="label">累计盈亏</div><div className={`value ${portfolio.summary.profit >= 0 ? "positive" : "negative"}`}>{formatPercent(portfolio.summary.profitRate)}</div></div>
        </div>
      </section>

      <section className="grid grid-2">
        {watched.map((item) => <FundCard key={item.fund.code} {...item} />)}
      </section>

      <section className="card" style={{ marginTop: 24 }}>
        <h2>风险提醒</h2>
        <div className="grid grid-3">
          {riskTips.slice(0, 6).map(({ fund, tip }) => (
            <div className="metric" key={`${fund.code}-${tip.title}`}>
              <div className="label">{fund.name}</div>
              <h3 className={tip.level}>{tip.title}</h3>
              <p className="muted">{tip.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
