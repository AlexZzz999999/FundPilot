import type { NavRecord } from "@/types/fund";

type CsvRow = Record<string, string>;

const headerAliases = {
  date: ["date", "日期"],
  unitNav: ["unitNav", "unit_nav", "单位净值"],
  accumulatedNav: ["accumulatedNav", "accumulated_nav", "累计净值"],
} as const;

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (const char of line) {
    if (char === "\"") {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      values.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current.trim());
  return values.map((value) => value.replace(/^"|"$/g, ""));
}

function pick(row: CsvRow, aliases: readonly string[]): string {
  for (const alias of aliases) {
    if (row[alias] !== undefined) {
      return row[alias];
    }
  }

  return "";
}

export function parseNavCsv(fundCode: string, csv: string): NavRecord[] {
  const lines = csv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);

  return lines.slice(1).map((line, index) => {
    const values = parseCsvLine(line);
    const row = headers.reduce<CsvRow>((result, header, headerIndex) => {
      result[header] = values[headerIndex] ?? "";
      return result;
    }, {});

    const date = pick(row, headerAliases.date);
    const unitNav = Number(pick(row, headerAliases.unitNav));
    const accumulatedNavText = pick(row, headerAliases.accumulatedNav);
    const accumulatedNav =
      accumulatedNavText === "" ? unitNav : Number(accumulatedNavText);

    if (!date || Number.isNaN(unitNav) || Number.isNaN(accumulatedNav)) {
      throw new Error(`Invalid NAV CSV row at line ${index + 2}.`);
    }

    return {
      fundCode,
      date,
      unitNav,
      accumulatedNav,
    };
  });
}

export const sampleCsv = `date,unitNav,accumulatedNav
2026-05-20,1.2100,1.2100
2026-05-21,1.2250,1.2250
2026-05-22,1.2180,1.2180
2026-05-24,1.2360,1.2360`;
