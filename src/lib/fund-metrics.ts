import type {
  DcaSimulation,
  DrawdownPoint,
  FundMetrics,
  NavRecord,
  ReturnPoint,
  RiskTip,
} from "@/types/fund";

const TRADING_DAYS_PER_YEAR = 252;
const RISK_FREE_RATE = 0.02;

function byDateAscending(a: NavRecord, b: NavRecord) {
  return a.date.localeCompare(b.date);
}

export function sortNavRecords(records: NavRecord[]): NavRecord[] {
  return [...records].sort(byDateAscending);
}

function dailyReturns(records: NavRecord[]): number[] {
  const sorted = sortNavRecords(records);
  const returns: number[] = [];

  for (let index = 1; index < sorted.length; index += 1) {
    const previous = sorted[index - 1].unitNav;
    const current = sorted[index].unitNav;

    if (previous > 0) {
      returns.push(current / previous - 1);
    }
  }

  return returns;
}

function standardDeviation(values: number[]): number {
  if (values.length < 2) {
    return 0;
  }

  const average = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance =
    values.reduce((sum, value) => sum + (value - average) ** 2, 0) /
    (values.length - 1);

  return Math.sqrt(variance);
}

function findReturnOverMonths(records: NavRecord[], months: number): number | null {
  const sorted = sortNavRecords(records);
  const latest = sorted.at(-1);

  if (!latest) {
    return null;
  }

  const targetDate = new Date(latest.date);
  targetDate.setMonth(targetDate.getMonth() - months);

  const start = [...sorted]
    .reverse()
    .find((record) => new Date(record.date) <= targetDate);

  if (!start || start.unitNav <= 0) {
    return null;
  }

  return latest.unitNav / start.unitNav - 1;
}

export function calculateDrawdownSeries(records: NavRecord[]): DrawdownPoint[] {
  let peak = 0;

  return sortNavRecords(records).map((record) => {
    peak = Math.max(peak, record.unitNav);

    return {
      date: record.date,
      drawdown: peak > 0 ? record.unitNav / peak - 1 : 0,
    };
  });
}

export function calculateReturnSeries(records: NavRecord[]): ReturnPoint[] {
  const sorted = sortNavRecords(records);
  const first = sorted[0];

  if (!first || first.unitNav <= 0) {
    return [];
  }

  return sorted.map((record) => ({
    date: record.date,
    returnRate: record.unitNav / first.unitNav - 1,
  }));
}

export function calculateFundMetrics(records: NavRecord[]): FundMetrics {
  const sorted = sortNavRecords(records);
  const latest = sorted.at(-1);

  if (!latest) {
    throw new Error("At least one NAV record is required to calculate metrics.");
  }

  const returns = dailyReturns(sorted);
  const averageReturn =
    returns.length > 0
      ? returns.reduce((sum, value) => sum + value, 0) / returns.length
      : 0;
  const annualizedReturn = averageReturn * TRADING_DAYS_PER_YEAR;
  const annualizedVolatility =
    standardDeviation(returns) * Math.sqrt(TRADING_DAYS_PER_YEAR);
  const drawdownSeries = calculateDrawdownSeries(sorted);
  const maxDrawdown = Math.min(...drawdownSeries.map((point) => point.drawdown), 0);

  return {
    latestNav: latest.unitNav,
    latestDate: latest.date,
    return1m: findReturnOverMonths(sorted, 1),
    return3m: findReturnOverMonths(sorted, 3),
    return6m: findReturnOverMonths(sorted, 6),
    return1y: findReturnOverMonths(sorted, 12),
    maxDrawdown,
    annualizedVolatility,
    sharpeRatio:
      annualizedVolatility > 0
        ? (annualizedReturn - RISK_FREE_RATE) / annualizedVolatility
        : null,
    currentDrawdown: drawdownSeries.at(-1)?.drawdown ?? 0,
  };
}

export function simulateDca(
  records: NavRecord[],
  amountPerPeriod: number,
  everyNthRecord = 1,
): DcaSimulation {
  const sorted = sortNavRecords(records);
  let totalInvested = 0;
  let shares = 0;
  let maxFloatingLoss = 0;

  const points = sorted
    .filter((_, index) => index % everyNthRecord === 0)
    .map((record) => {
      totalInvested += amountPerPeriod;
      shares += amountPerPeriod / record.unitNav;

      const marketValue = shares * record.unitNav;
      const returnRate = marketValue / totalInvested - 1;
      maxFloatingLoss = Math.min(maxFloatingLoss, returnRate);

      return {
        date: record.date,
        invested: totalInvested,
        marketValue,
        shares,
        returnRate,
      };
    });

  const finalPoint = points.at(-1);

  return {
    totalInvested,
    finalMarketValue: finalPoint?.marketValue ?? 0,
    totalReturnRate: finalPoint?.returnRate ?? 0,
    maxFloatingLoss,
    points,
  };
}

export function buildRiskTips(metrics: FundMetrics): RiskTip[] {
  const tips: RiskTip[] = [];

  if (metrics.maxDrawdown <= -0.25) {
    tips.push({
      title: "历史回撤较深",
      level: "danger",
      description: "最大回撤超过 25%，高位买入后可能经历较长时间浮亏。",
    });
  } else if (metrics.maxDrawdown <= -0.12) {
    tips.push({
      title: "存在明显波动",
      level: "warning",
      description: "最大回撤超过 12%，适合用仓位控制或定投降低择时压力。",
    });
  }

  if (metrics.annualizedVolatility >= 0.35) {
    tips.push({
      title: "年化波动偏高",
      level: "warning",
      description: "净值波动较大，短期买卖更容易受情绪影响。",
    });
  }

  if ((metrics.return3m ?? 0) > 0.15 && metrics.currentDrawdown > -0.03) {
    tips.push({
      title: "近期涨幅较快",
      level: "info",
      description: "近 3 个月涨幅较高且回撤不深，追加买入前应关注追涨风险。",
    });
  }

  if (tips.length === 0) {
    tips.push({
      title: "风险信号温和",
      level: "info",
      description: "当前样本下没有突出的回撤或波动警报，仍需结合持仓比例判断。",
    });
  }

  return tips;
}
