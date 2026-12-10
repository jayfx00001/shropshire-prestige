import { PageHeader } from "@/components/site-layout";
import { FinanceCalculator } from "@/components/finance-calculator";
import { EnquiryForm } from "@/components/enquiry-form";

export default function Finance() {
  return (
    <>
      <PageHeader eyebrow="Sell your car · Finance · Sourcing" title="Sell your car, part exchange or finance"
        intro="Hire Purchase, Personal Contract Purchase, or a straightforward part-exchange. We also buy prestige SUVs and 4x4s outright and source specific cars on request." />
      <section className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7"><FinanceCalculator /></div>
        <div className="lg:col-span-5 space-y-10">
          {[
            ["SELL", "Sell your car", "Send us the registration, mileage and photos. We make a straight written offer and pay promptly, purchase or not."],
            ["HP", "Hire Purchase", "Fixed monthly payments after a deposit. Once the last payment is made, the car is yours. No mileage limits."],
            ["PCP", "Personal Contract Purchase", "Lower monthly payments with an optional final payment. At the end: pay it and keep the car, part-exchange it, or hand it back within agreed mileage and condition."],
            ["PX", "Part-exchange", "Share your registration and mileage. We'll give a considered valuation, and can inspect your car during your viewing."],
          ].map(([k, t, d]) => (
            <div key={k} className="grid grid-cols-[4rem_1fr] gap-4 border-t pt-6">
              <span className="font-data text-primary text-lg">{k}</span>
              <div><h3 className="font-display text-xl text-white">{t}</h3><p className="text-muted-foreground mt-2">{d}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-[1400px] mx-auto px-6 mt-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-primary">Request a quote</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mt-3">Finance or valuation enquiry</h2>
          <p className="text-muted-foreground mt-4">No credit search is made at this stage. We'll come back with a written, illustrative quote.</p>
        </div>
        <div className="lg:col-span-8"><EnquiryForm defaultType="finance" types={["finance", "part_exchange"]} /></div>
      </section>
    </>
  );
}
