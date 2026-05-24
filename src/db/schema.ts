import type { Fund, FundTransaction, NavRecord } from "@/types/fund";

export const tableNames = {
  funds: "funds",
  navRecords: "nav_records",
  transactions: "transactions",
} as const;

export type FundRow = Fund;
export type NavRecordRow = NavRecord;
export type TransactionRow = FundTransaction;

export const sqliteSchema = `
CREATE TABLE IF NOT EXISTS funds (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  manager TEXT NOT NULL,
  riskLevel TEXT NOT NULL,
  tags TEXT NOT NULL,
  watched INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS nav_records (
  fundCode TEXT NOT NULL,
  date TEXT NOT NULL,
  unitNav REAL NOT NULL,
  accumulatedNav REAL NOT NULL,
  PRIMARY KEY (fundCode, date),
  FOREIGN KEY (fundCode) REFERENCES funds(code)
);

CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  fundCode TEXT NOT NULL,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  amount REAL NOT NULL,
  unitNav REAL NOT NULL,
  shares REAL NOT NULL,
  fee REAL DEFAULT 0,
  FOREIGN KEY (fundCode) REFERENCES funds(code)
);
`;
