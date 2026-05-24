"use client";

import { useMemo, useState } from "react";
import { parseNavCsv } from "@/lib/importers/csv";

export function CsvPreview({ sampleCsv }: { sampleCsv: string }) {
  const [csv, setCsv] = useState(sampleCsv);
  const [fundCode, setFundCode] = useState("000001");
  const result = useMemo(() => {
    try {
      return { records: parseNavCsv(fundCode, csv), error: null };
    } catch (error) {
      return { records: [], error: error instanceof Error ? error.message : "解析失败" };
    }
  }, [csv, fundCode]);

  return (
    <section className="grid grid-2">
      <div className="card">
        <h2>输入</h2>
        <input value={fundCode} onChange={(event) => setFundCode(event.target.value)} className="textarea" style={{ minHeight: 44, marginBottom: 12 }} aria-label="fund code" />
        <textarea value={csv} onChange={(event) => setCsv(event.target.value)} className="textarea" aria-label="csv" />
      </div>
      <div className="card">
        <h2>预览</h2>
        {result.error ? <p className="danger">{result.error}</p> : <p className="muted">成功解析 {result.records.length} 条净值记录。</p>}
        <table className="table"><tbody>{result.records.map((record) => <tr key={record.date}><td>{record.date}</td><td>{record.unitNav.toFixed(4)}</td><td>{record.accumulatedNav.toFixed(4)}</td></tr>)}</tbody></table>
      </div>
    </section>
  );
}
