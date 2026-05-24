import { FundCard } from "@/components/FundCard";
import { getFundCards } from "@/lib/view-models";

export default function FundsPage() {
  const funds = getFundCards();

  return (
    <>
      <div className="hero">
        <div>
          <p className="label">基金池</p>
          <h1>关注基金的收益、回撤和波动对比。</h1>
        </div>
      </div>
      <section className="grid grid-2">
        {funds.map((item) => <FundCard key={item.fund.code} {...item} />)}
      </section>
    </>
  );
}
