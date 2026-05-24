import { sampleCsv } from "@/lib/importers/csv";
import { CsvPreview } from "./preview";

export default function ImportPage() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="label">CSV 导入</p>
          <h1>粘贴每日净值 CSV，先预览解析结果。</h1>
          <p className="muted">支持表头 date/unitNav/accumulatedNav，也支持 日期/单位净值/累计净值。</p>
        </div>
      </section>
      <CsvPreview sampleCsv={sampleCsv} />
    </>
  );
}
