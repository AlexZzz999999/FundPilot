import { describe, expect, it } from "vitest";
import { calculateDrawdownSeries, calculateFundMetrics, simulateDca } from "@/lib/fund-metrics";
import type { NavRecord } from "@/types/fund";

const records: NavRecord[] = [
  { fundCode: "A", date: "2026-01-01", unitNav: 1, accumulatedNav: 1 },
  { fundCode: "A", date: "2026-02-01", unitNav: 1.2, accumulatedNav: 1.2 },
  { fundCode: "A", date: "2026-03-01", unitNav: 0.9, accumulatedNav: 0.9 },
  { fundCode: "A", date: "2026-04-01", unitNav: 1.35, accumulatedNav: 1.35 },
];

describe("fund metrics", () => {
  it("calculates max drawdown and latest nav", () => {
    const metrics = calculateFundMetrics(records);
    expect(metrics.latestNav).toBe(1.35);
    expect(metrics.maxDrawdown).toBeCloseTo(-0.25);
  });

  it("builds drawdown series", () => {
    expect(calculateDrawdownSeries(records)[2].drawdown).toBeCloseTo(-0.25);
  });

  it("simulates DCA", () => {
    const dca = simulateDca(records, 1000);
    expect(dca.totalInvested).toBe(4000);
    expect(dca.finalMarketValue).toBeGreaterThan(4000);
  });
});
