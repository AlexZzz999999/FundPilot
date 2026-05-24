import type { Fund, FundTransaction, NavRecord } from "@/types/fund";

export const funds: Fund[] = [
  {
    code: "000001",
    name: "稳健成长混合",
    category: "hybrid",
    manager: "张明",
    riskLevel: "medium",
    tags: ["均衡", "长期持有", "中等波动"],
    watched: true,
  },
  {
    code: "110022",
    name: "沪深300指数增强",
    category: "index",
    manager: "李华",
    riskLevel: "high",
    tags: ["宽基指数", "权益", "定投候选"],
    watched: true,
  },
  {
    code: "270042",
    name: "安心债券",
    category: "bond",
    manager: "王宁",
    riskLevel: "low",
    tags: ["债券", "低波动", "防守"],
    watched: false,
  },
];

const baseDates = [
  "2025-05-31",
  "2025-06-30",
  "2025-07-31",
  "2025-08-31",
  "2025-09-30",
  "2025-10-31",
  "2025-11-30",
  "2025-12-31",
  "2026-01-31",
  "2026-02-28",
  "2026-03-31",
  "2026-04-30",
  "2026-05-24",
];

function makeNavRecords(fundCode: string, navs: number[]): NavRecord[] {
  return navs.map((unitNav, index) => ({
    fundCode,
    date: baseDates[index],
    unitNav,
    accumulatedNav: unitNav,
  }));
}

export const navRecords: NavRecord[] = [
  ...makeNavRecords("000001", [
    1.02, 1.04, 1.08, 1.05, 1.1, 1.15, 1.11, 1.18, 1.2, 1.17, 1.23, 1.27,
    1.25,
  ]),
  ...makeNavRecords("110022", [
    0.92, 0.96, 1.03, 0.99, 1.08, 1.16, 1.07, 1.22, 1.28, 1.18, 1.34, 1.42,
    1.37,
  ]),
  ...makeNavRecords("270042", [
    1.01, 1.015, 1.018, 1.022, 1.026, 1.03, 1.034, 1.036, 1.04, 1.042, 1.047,
    1.051, 1.053,
  ]),
];

export const transactions: FundTransaction[] = [
  {
    id: "tx-1",
    fundCode: "000001",
    date: "2025-06-30",
    type: "buy",
    amount: 4000,
    unitNav: 1.04,
    shares: 3846.1538,
    fee: 4,
  },
  {
    id: "tx-2",
    fundCode: "000001",
    date: "2025-11-30",
    type: "buy",
    amount: 3000,
    unitNav: 1.11,
    shares: 2702.7027,
    fee: 3,
  },
  {
    id: "tx-3",
    fundCode: "110022",
    date: "2025-07-31",
    type: "buy",
    amount: 5000,
    unitNav: 1.03,
    shares: 4854.3689,
    fee: 5,
  },
  {
    id: "tx-4",
    fundCode: "110022",
    date: "2026-02-28",
    type: "buy",
    amount: 2000,
    unitNav: 1.18,
    shares: 1694.9153,
    fee: 2,
  },
  {
    id: "tx-5",
    fundCode: "270042",
    date: "2025-08-31",
    type: "buy",
    amount: 3000,
    unitNav: 1.022,
    shares: 2935.4207,
    fee: 1,
  },
];
