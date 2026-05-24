"use client";

import { useMemo, useState } from "react";
import { parseNavCsv, sampleCsv } from "@/lib/importers/csv";

export function ImportPreview() {
  const [fundCode, setFundCode] = useState("000001");
  const [csv, setCsv] = useState(sampleCsv);

  const result = useMemo(() => {
    try {
      return { records: parseNavCsv(fundCode, csv), error: "" };
    } catch (error) {
      return { records: [], error: error instanceof Error ? error.message : "CSV 解析失败" };
    }
  }, [csv, fundCode]);

  return (
    <div className="grid grid-2">
      <div className="card">
        <h2>CSV 内容</h2>
        <p className="muted">支持字段：date/unitNav/accumulatedNav，也支持中文表头：日期/单位净值/累计净值。</p>
        <input value={fundCode} onChange={(event) => setFundCode(event.target.value)} aria-label="基金代码" style={{ marginBottom: 12, padding: 10, width: "100%" }} />
        <textarea className="textarea" value={csv} onChange={(event) => setCsv(event.target.value)} />
      </div>
      <div className="card">
        <h2>解析预览</h2>
        {result.error ? <p className="danger">{result.error}</p> : <p className="positive">已解析 {result.records.length} 条净值记录</p>}
        <table className="table">
          <thead><tr><th>日期</th><th>单位净值</th><th>累计净值</th></tr></thead>
          <tbody>{result.records.map((record) => <tr key={record.date}><td>{record.date}</td><td>{record.unitNav.toFixed(4)}</td><td>{record.accumulatedNav.toFixed(4)}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
