import { useMemo, useState, type ReactNode } from "react";
import { Slider } from "@/components/ui/slider";
import { estimateFinance, gbp, gbp2, dealership, type FinanceType } from "@/lib/dealership-config";

const terms = [24, 36, 48, 60];

export function FinanceCalculator({ price: fixedPrice, compact = false }: { price?: number; compact?: boolean }) {
  const [price, setPrice] = useState(fixedPrice ?? 38950);
  const p = fixedPrice ?? price;
  const [depositPct, setDepositPct] = useState(15);
  const [months, setMonths] = useState(48);
  const [type, setType] = useState<FinanceType>("PCP");
  const [mileage, setMileage] = useState(8000);
  const apr = 9.9;
  const deposit = Math.round((p * depositPct) / 100);
  const r = useMemo(() => estimateFinance(p, deposit, months, apr, type, mileage), [p, deposit, months, type, mileage]);

  return (
    <div className="bg-[#171717] border border-[#242424] text-secondary-foreground p-6 md:p-8 relative" data-testid="finance-calculator">
      <div className="absolute top-0 left-0 right-0 led-line" />
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-accent">Monthly estimator</p>
        <div className="flex bg-white/5 p-1">
          {(["PCP", "HP"] as FinanceType[]).map((t) => (
            <button key={t} onClick={() => setType(t)} data-testid={`button-finance-${t.toLowerCase()}`}
              className={`px-4 py-1.5 text-xs font-data transition-colors ${type === t ? "bg-accent text-accent-foreground" : "text-secondary-foreground/60 hover:text-secondary-foreground"}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-end gap-3">
        <span key={`${r.monthly.toFixed(0)}`} className="font-display text-5xl md:text-6xl text-white leading-none rise" data-testid="text-monthly">{gbp2(r.monthly)}</span>
        <span className="text-secondary-foreground/60 pb-2">/ month</span>
      </div>
      <p className="text-xs text-secondary-foreground/50 mt-2 font-data">{months} payments · {apr}% APR representative (illustrative)</p>

      <div className={`mt-8 grid gap-7 ${compact ? "" : "md:grid-cols-2"}`}>
        {fixedPrice === undefined && (
          <Field label="Vehicle price" value={gbp(price)}>
            <Slider value={[price]} min={15000} max={60000} step={500} onValueChange={(v) => setPrice(v[0])} data-testid="slider-price" />
          </Field>
        )}
        <Field label={`Deposit (${depositPct}%)`} value={gbp(deposit)}>
          <Slider value={[depositPct]} min={0} max={50} step={1} onValueChange={(v) => setDepositPct(v[0])} data-testid="slider-deposit" />
        </Field>
        {type === "PCP" && (
          <Field label="Annual mileage" value={`${mileage.toLocaleString("en-GB")} mi`}>
            <Slider value={[mileage]} min={5000} max={20000} step={1000} onValueChange={(v) => setMileage(v[0])} data-testid="slider-mileage" />
          </Field>
        )}
        <div>
          <p className="text-xs text-secondary-foreground/60 mb-3">Term</p>
          <div className="grid grid-cols-4 gap-1">
            {terms.map((t) => (
              <button key={t} onClick={() => setMonths(t)} data-testid={`button-term-${t}`}
                className={`py-2 font-data text-sm border transition-all ${months === t ? "border-accent text-accent" : "border-white/10 text-secondary-foreground/60 hover:border-white/30"}`}>{t}m</button>
            ))}
          </div>
        </div>
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-px bg-white/10 font-data text-sm">
        {[["Cash price", gbp(p)], ["Deposit", gbp(deposit)], ["Amount of credit", gbp(r.credit)], [type === "PCP" ? "Optional final payment" : "Final payment", type === "PCP" ? gbp(r.balloon) : "None"], ["Total charge of credit", gbp(r.interest)], ["Total amount payable", gbp(r.total)]].map(([k, v]) => (
          <div key={k} className="bg-secondary py-3 pr-3"><dt className="text-[0.65rem] text-secondary-foreground/50 uppercase tracking-widest">{k}</dt><dd className="mt-1">{v}</dd></div>
        ))}
      </dl>
      <p className="mt-6 text-[0.7rem] leading-relaxed text-secondary-foreground/45">{dealership.financeNote}</p>
    </div>
  );
}

function Field({ label, value, children }: { label: string; value: string; children: ReactNode }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-3"><span className="text-secondary-foreground/60">{label}</span><span className="font-data text-accent">{value}</span></div>
      {children}
    </div>
  );
}
