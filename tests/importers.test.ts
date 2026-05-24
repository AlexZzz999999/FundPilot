import { describe, expect, it } from "vitest";
import { parseNavCsv } from "@/lib/importers/csv";

describe("parseNavCsv", () => {
  it("parses English headers", () => {
    const rows = parseNavCsv("000001", "date,unitNav,accumulatedNav\n2026-01-01,1.1,1.2");
    expect(rows).toEqual([{ fundCode: "000001", date: "2026-01-01", unitNav: 1.1, accumulatedNav: 1.2 }]);
  });

  it("parses Chinese headers", () => {
    const rows = parseNavCsv("000001", "日期,单位净值,累计净值\n2026-01-01,1.1,1.2");
    expect(rows[0].unitNav).toBe(1.1);
  });
});
