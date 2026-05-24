import { describe, expect, it } from "vitest";
import { calculateHolding } from "@/lib/portfolio";
import type { FundTransaction } from "@/types/fund";

describe("portfolio", () => {
  it("calculates holding profit", () => {
    const transactions: FundTransaction[] = [
      { id: "1", fundCode: "A", date: "2026-01-01", type: "buy", amount: 1000, unitNav: 1, shares: 1000 },
      { id: "2", fundCode: "A", date: "2026-02-01", type: "buy", amount: 500, unitNav: 1.25, shares: 400 },
    ];
    const holding = calculateHolding("A", transactions, 1.5);
    expect(holding.shares).toBe(1400);
    expect(holding.marketValue).toBe(2100);
    expect(holding.profit).toBe(600);
  });
});
