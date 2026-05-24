export type FundCategory =
  | "equity"
  | "hybrid"
  | "bond"
  | "index"
  | "qdii"
  | "money";

export type RiskLevel = "low" | "medium" | "high";
export type TransactionType = "buy" | "sell" | "dividend";
export type RiskTipLevel = "info" | "warning" | "danger";

export interface Fund {
  code: string;
  name: string;
  category: FundCategory;
  manager: string;
  riskLevel: RiskLevel;
  tags: string[];
  watched: boolean;
}

export interface NavRecord {
  fundCode: string;
  date: string;
  unitNav: number;
  accumulatedNav: number;
}

export interface FundTransaction {
  id: string;
  fundCode: string;
  date: string;
  type: TransactionType;
  amount: number;
  unitNav: number;
  shares: number;
  fee?: number;
}

export interface FundMetrics {
  latestNav: number;
  latestDate: string;
  return1m: number | null;
  return3m: number | null;
  return6m: number | null;
  return1y: number | null;
  maxDrawdown: number;
  annualizedVolatility: number;
  sharpeRatio: number | null;
  currentDrawdown: number;
}

export interface DrawdownPoint {
  date: string;
  drawdown: number;
}

export interface ReturnPoint {
  date: string;
  returnRate: number;
}

export interface DcaSimulationPoint {
  date: string;
  invested: number;
  marketValue: number;
  shares: number;
  returnRate: number;
}

export interface DcaSimulation {
  totalInvested: number;
  finalMarketValue: number;
  totalReturnRate: number;
  maxFloatingLoss: number;
  points: DcaSimulationPoint[];
}

export interface Holding {
  fundCode: string;
  shares: number;
  cost: number;
  marketValue: number;
  profit: number;
  profitRate: number;
  averageCostNav: number;
}

export interface RiskTip {
  title: string;
  level: RiskTipLevel;
  description: string;
}
