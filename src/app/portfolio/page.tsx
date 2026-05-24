import { funds } from "@/data/sample-data";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { getPortfolioView } from "@/lib/view-models";

export default function PortfolioPage() {
  const { holdings, summary, transactions } = getPortfolioView();

  return (
    <>
      <section className="hero">
        <div>
          <p className="label">组合持仓</p>
          <h1>成本、份额、市值和浮动盈亏。</h1>
        </div>
        <div className="grid grid-2">
          <div className="metric"><div className="label">总成本</div><div className="value">{formatCurrency(summary.cost)}</div></div>
          <div className="metric"><div className="label">总收益率</div><div className={`value ${summary.profit >= 0 ? "positive" : "negative"}`}>{formatPercent(summary.profitRate)}</div></div>
        </div>
      </section>
      <section className="card">
        <h2>当前持仓</h2>
        <table className="table"><thead><tr><th>基金</th><th>份额</th><th>成本</th><th>市值</th><th>收益率</th></tr></thead><tbody>{holdings.map((holding) => { const fund = funds.find((item) => item.code === holding.fundCode); return <tr key={holding.fundCode}><td>{fund?.name ?? holding.fundCode}</td><td>{formatNumber(holding.shares, 2)}</td><td>{formatCurrency(holding.cost)}</td><td>{formatCurrency(holding.marketValue)}</td><td className={holding.profit >= 0 ? "positive" : "negative"}>{formatPercent(holding.profitRate)}</td></tr>; })}</tbody></table>
      </section>
      <section className="card" style={{ marginTop: 24 }}>
        <h2>交易记录</h2>
        <table className="table"><tbody>{transactions.map((transaction) => <tr key={transaction.id}><td>{transaction.date}</td><td>{transaction.fundCode}</td><td>{transaction.type}</td><td>{formatCurrency(transaction.amount)}</td><td>{formatNumber(transaction.unitNav, 3)}</td></tr>)}</tbody></table>
      </section>
    </>
  );
}
