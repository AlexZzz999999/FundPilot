import { funds, navRecords, transactions } from "@/data/sample-data";
import {
  buildRiskTips,
  calculateDrawdownSeries,
  calculateFundMetrics,
  calculateReturnSeries,
  simulateDca,
  sortNavRecords,
} from "@/lib/fund-metrics";
import { calculatePortfolio, summarizePortfolio } from "@/lib/portfolio";

export function navForFund(code: string) {
  return navRecords.filter((record) => record.fundCode === code);
}

export function getFundCards() {
  return funds.map((fund) => {
    const records = navForFund(fund.code);
    const metrics = calculateFundMetrics(records);

    return {
      fund,
      metrics,
      tips: buildRiskTips(metrics),
      records: sortNavRecords(records),
    };
  });
}

export function getFundDetail(code: string) {
  const fund = funds.find((item) => item.code === code);

  if (!fund) {
    return null;
  }

  const records = navForFund(code);
  const metrics = calculateFundMetrics(records);

  return {
    fund,
    records: sortNavRecords(records),
    metrics,
    tips: buildRiskTips(metrics),
    drawdowns: calculateDrawdownSeries(records),
    returns: calculateReturnSeries(records),
    dca: simulateDca(records, 1000),
  };
}

export function getPortfolioView() {
  const holdings = calculatePortfolio(transactions, navRecords);
  const summary = summarizePortfolio(holdings);

  return {
    holdings,
    summary,
    transactions,
  };
}
