import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Search, ChevronDown } from "lucide-react";
import { useListVehicles, useGetVehicleSummary, type ListVehiclesParams, type ListVehiclesSort } from "@workspace/api-client-react";
import { VehicleCard, VehicleCardSkeleton } from "@/components/vehicle-card";
import { gbp } from "@/lib/dealership-config";

const priceSteps = [30000, 35000, 40000, 45000, 50000];
const sorts: { v: ListVehiclesSort; l: string }[] = [
  { v: "featured", l: "Featured" }, { v: "price_asc", l: "Price: low to high" }, { v: "price_desc", l: "Price: high to low" },
  { v: "mileage_asc", l: "Lowest mileage" }, { v: "year_desc", l: "Newest first" },
];

export default function Stock() {
  const { data: summary } = useGetVehicleSummary();
  const [show, setShow] = useState<"available" | "all">("available");
  const [make, setMake] = useState("");
  const [fuel, setFuel] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<ListVehiclesSort>("featured");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSearch(searchInput.trim()), 300);
    return () => window.clearTimeout(timer.current);
  }, [searchInput]);

  const params = useMemo<ListVehiclesParams>(() => ({
    sort, ...(make && { make }), ...(fuel && { fuelType: fuel }), ...(maxPrice && { maxPrice: Number(maxPrice) }), ...(search && { search }),
  }), [sort, make, fuel, maxPrice, search]);
  const { data, isLoading, isError, refetch } = useListVehicles(params);
  const list = useMemo(() => (data ?? []).filter((v) => show === "all" || v.status === "available"), [data, show]);
  const reset = () => { setMake(""); setFuel(""); setMaxPrice(""); setSearchInput(""); setShow("available"); setSort("featured"); };

  return (
    <div className="max-w-[1400px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-24">
      <h1 className="font-display text-4xl md:text-6xl text-white leading-[0.98] max-w-4xl rise">Prestige SUVs and cars for sale</h1>
      <p className="text-[#9C9C9C] mt-5" data-testid="text-stock-summary">
        {summary ? <>{summary.availableCount} available of {summary.totalVehicles} in stock &middot; {gbp(summary.minPriceGbp)} to {gbp(summary.maxPriceGbp)}</> : <span className="inline-block h-4 w-72 bg-[#171717] animate-pulse" />}
      </p>

      <div className="mt-10 bg-[#171717] border border-[#242424] p-4 md:p-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_1fr_1fr_1.4fr] items-end">
        <Ctl label="Show">
          <div className="flex h-11 border border-[#3D3D3D]">
            {(["available", "all"] as const).map((s) => (
              <button key={s} onClick={() => setShow(s)} data-testid={`button-show-${s}`}
                className={`px-4 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${show === s ? "bg-[#E10A17] text-white" : "text-[#9C9C9C] hover:text-white"}`}>{s}</button>
            ))}
          </div>
        </Ctl>
        <Ctl label="Make"><Sel value={make} onChange={setMake} testid="select-make" opts={[["", "Any make"], ...(summary?.makes ?? []).map((m) => [m.name, `${m.name} (${m.count})`] as [string, string])]} /></Ctl>
        <Ctl label="Fuel"><Sel value={fuel} onChange={setFuel} testid="select-fuel" opts={[["", "Any fuel"], ...(summary?.fuelTypes ?? []).map((m) => [m.name, `${m.name} (${m.count})`] as [string, string])]} /></Ctl>
        <Ctl label="Maximum price"><Sel value={maxPrice} onChange={setMaxPrice} testid="select-max-price" opts={[["", "No maximum"], ...priceSteps.map((p) => [String(p), gbp(p)] as [string, string])]} /></Ctl>
        <Ctl label="Sort"><Sel value={sort} onChange={(v) => setSort(v as ListVehiclesSort)} testid="select-sort" opts={sorts.map((s) => [s.v, s.l] as [string, string])} /></Ctl>
        <Ctl label="Search">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C9C9C]" />
            <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder="Make, model, colour" data-testid="input-search"
              className="w-full h-11 bg-[#0C0C0C] border border-[#3D3D3D] pl-9 pr-3 text-sm text-white placeholder:text-[#9C9C9C]/70 outline-none focus:border-[#E10A17] transition-colors" />
          </div>
        </Ctl>
      </div>
      <div className="flex items-center justify-between mt-5 mb-8">
        <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-white" data-testid="text-result-count">{isLoading ? "Loading" : `${list.length} ${list.length === 1 ? "car" : "cars"}`}</p>
        <button onClick={reset} className="text-[11px] uppercase tracking-[0.16em] text-[#9C9C9C] hover:text-white" data-testid="button-reset">Reset filters</button>
      </div>

      {isError ? (
        <Panel title="Stock couldn't be loaded" body="Please check your connection and try again."><button onClick={() => refetch()} className="btn-red" data-testid="button-retry">Try again</button></Panel>
      ) : isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{Array.from({ length: 6 }).map((_, i) => <VehicleCardSkeleton key={i} />)}</div>
      ) : list.length === 0 ? (
        <Panel title="Nothing matches those filters" body="Widen the search, or tell us what you're after and we'll source it.">
          <button onClick={reset} className="btn-dark" data-testid="button-empty-reset">Reset filters</button>
          <Link href="/contact" className="btn-red" data-testid="link-empty-source">We'll source it</Link>
        </Panel>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.map((v, i) => <VehicleCard key={v.id} vehicle={v} index={i} />)}</div>
      )}
    </div>
  );
}

function Ctl({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#9C9C9C] mb-2">{label}</span>{children}</label>;
}

function Sel({ value, onChange, opts, testid }: { value: string; onChange: (v: string) => void; opts: [string, string][]; testid: string }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)} data-testid={testid}
        className="appearance-none w-full h-11 bg-[#0C0C0C] border border-[#3D3D3D] pl-3 pr-9 text-sm text-white outline-none focus:border-[#E10A17] cursor-pointer">
        {opts.map(([v, l]) => <option key={v} value={v} className="bg-[#171717]">{l}</option>)}
      </select>
      <ChevronDown className="h-4 w-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#9C9C9C] pointer-events-none" />
    </div>
  );
}

function Panel({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="bg-[#171717] border border-[#242424] px-6 py-16 text-center">
      <p className="font-display text-2xl text-white">{title}</p>
      <p className="text-[#9C9C9C] mt-3">{body}</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">{children}</div>
    </div>
  );
}
