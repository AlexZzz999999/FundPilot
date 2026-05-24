import type { FundTransaction, Holding, NavRecord } from "@/types/fund";
import { sortNavRecords } from "@/lib/fund-metrics";

export function latestNavByFund(records: NavRecord[]): Map<string, NavRecord> {
  const latest = new Map<string, NavRecord>();

  for (const record of sortNavRecords(records)) {
    latest.set(record.fundCode, record);
  }

  return latest;
}

export function calculateHolding(
  fundCode: string,
  transactions: FundTransaction[],
  latestNav: number,
): Holding {
  let shares = 0;
  let cost = 0;

  for (const transaction of transactions.filter((item) => item.fundCode === fundCode)) {
    const fee = transaction.fee ?? 0;

    if (transaction.type === "buy") {
      shares += transaction.shares;
      cost += transaction.amount + fee;
    }

    if (transaction.type === "sell") {
      const sellRatio = shares > 0 ? transaction.shares / shares : 0;
      shares -= transaction.shares;
      cost -= cost * Math.min(sellRatio, 1);
    }

    if (transaction.type === "dividend") {
      cost -= transaction.amount;
    }
  }

  const marketValue = shares * latestNav;
  const profit = marketValue - cost;

  return {
    fundCode,
    shares,
    cost,
    marketValue,
    profit,
    profitRate: cost > 0 ? profit / cost : 0,
    averageCostNav: shares > 0 ? cost / shares : 0,
  };
}

export function calculatePortfolio(
  transactions: FundTransaction[],
  records: NavRecord[],
): Holding[] {
  const latestNav = latestNavByFund(records);
  const fundCodes = [...new Set(transactions.map((transaction) => transaction.fundCode))];

  return fundCodes.map((fundCode) =>
    calculateHolding(
      fundCode,
      transactions,
      latestNav.get(fundCode)?.unitNav ?? 0,
    ),
  );
}

export function summarizePortfolio(holdings: Holding[]) {
  const cost = holdings.reduce((sum, holding) => sum + holding.cost, 0);
  const marketValue = holdings.reduce(
    (sum, holding) => sum + holding.marketValue,
    0,
  );
  const profit = marketValue - cost;

  return {
    cost,
    marketValue,
    profit,
    profitRate: cost > 0 ? profit / cost : 0,
  };
}
