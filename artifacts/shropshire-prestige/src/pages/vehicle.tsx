import { useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Check, ShieldCheck, Leaf } from "lucide-react";
import { useGetVehicleBySlug, getGetVehicleBySlugQueryKey } from "@workspace/api-client-react";
import { StatusTag } from "@/components/vehicle-card";
import { FinanceCalculator } from "@/components/finance-calculator";
import { EnquiryForm } from "@/components/enquiry-form";
import { gbp, miles, resolveImage } from "@/lib/dealership-config";

export default function VehicleDetail() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { data: v, isLoading, isError, refetch } = useGetVehicleBySlug(slug, { query: { enabled: !!slug, queryKey: getGetVehicleBySlugQueryKey(slug) } });
  const [active, setActive] = useState(0);

  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 pt-12">
        <div className="h-4 w-40 bg-[#171717] animate-pulse" /><div className="h-20 w-2/3 bg-[#171717] animate-pulse mt-6" />
        <div className="aspect-[21/9] bg-[#171717] animate-pulse mt-10" />
      </div>
    );
  }
  if (isError || !v) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <p className="eyebrow text-primary">Not in stock</p>
        <h1 className="font-display text-4xl text-white mt-4">This car is no longer available.</h1>
        <p className="text-muted-foreground mt-4">It may have been sold, or the link is incorrect.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={() => refetch()} className="btn-dark" data-testid="button-retry">Try again</button>
          <Link href="/stock" className="btn-red">Browse stock</Link>
        </div>
      </div>
    );
  }

  const images = [v.imageUrl, ...v.galleryImages.filter((g) => g !== v.imageUrl)];
  const title = `${v.year} ${v.make} ${v.model} ${v.variant}`;
  const specs: [string, string][] = [
    ["Registration", v.registrationPlate], ["Year", String(v.year)], ["Mileage", miles(v.mileage)], ["Engine", v.engineSize],
    ["Power", `${v.powerBhp} BHP`], ["Transmission", v.transmission], ["Drivetrain", v.drivetrain], ["Fuel", v.fuelType],
    ["Body style", v.bodyStyle], ["Doors", String(v.doors)], ["Exterior colour", v.exteriorColour], ["Interior trim", v.interiorTrim],
  ];

  return (
    <>
      <div className="max-w-[1400px] mx-auto px-6 pt-10">
        <Link href="/stock" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary group" data-testid="link-back"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Showroom stock</Link>
        <div className="mt-6 grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 rise">
            <div className="flex items-center gap-3"><StatusTag status={v.status} /><span className="plate" data-testid="text-reg">{v.registrationPlate}</span><span className="eyebrow text-muted-foreground">{v.year} · {v.make}</span></div>
            <h1 className="font-display text-4xl md:text-6xl text-white leading-[0.95] mt-4" data-testid="text-vehicle-title">{v.make} {v.model}</h1>
            <p className="text-lg uppercase tracking-wide text-[#9C9C9C] mt-2">{v.variant}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right rise" style={{ animationDelay: "120ms" }}>
            <p className="font-display text-4xl md:text-5xl text-white" data-testid="text-vehicle-price">{gbp(v.priceGbp)}</p>
            <a href="#enquire" className="mt-5 btn-red" data-testid="link-enquire">Book a viewing</a>
          </div>
        </div>
      </div>

      <section className="max-w-[1400px] mx-auto px-6 mt-10">
        <div className="relative aspect-[16/10] md:aspect-[21/9] overflow-hidden bg-secondary">
          {images.map((src, i) => (
            <img key={src + i} src={resolveImage(src)} alt={`${title} view ${i + 1}`} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`} />
          ))}
          <span className="absolute bottom-4 left-4 eyebrow text-secondary-foreground bg-secondary/70 px-2 py-1">{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
        </div>
        {images.length > 1 && (
          <div className="mt-3 flex gap-3 overflow-x-auto">
            {images.map((src, i) => (
              <button key={src + i} onClick={() => setActive(i)} data-testid={`button-gallery-${i}`}
                className={`shrink-0 w-28 aspect-[4/3] overflow-hidden border-2 transition-all ${i === active ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={resolveImage(src)} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-[1400px] mx-auto px-6 mt-10">
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 bg-[#171717] border border-[#242424]" data-testid="list-key-stats">
          {([["Year", String(v.year)], ["Mileage", v.mileage.toLocaleString("en-GB")], ["Engine", v.engineSize], ["BHP", String(v.powerBhp)], ["Fuel", v.fuelType], ["Transmission", v.transmission]] as [string, string][]).map(([k, val]) => (
            <div key={k} className="p-5 border-b lg:border-b-0 border-r border-[#242424]">
              <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9C9C9C]">{k}</dt>
              <dd className="mt-2 text-white font-bold uppercase">{val}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="max-w-[1400px] mx-auto px-6 mt-20 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-7">
          <p className="text-xl md:text-2xl font-semibold text-white leading-snug">{v.summary}</p>
          <p className="mt-6 text-muted-foreground leading-relaxed whitespace-pre-line">{v.description}</p>

          <h2 className="eyebrow text-primary mt-16">Technical specification</h2>
          <dl className="mt-4 grid sm:grid-cols-2 border-t" data-testid="list-specs">
            {specs.map(([k, val]) => (
              <div key={k} className="flex justify-between gap-4 py-3 border-b sm:odd:pr-6 sm:even:pl-6">
                <dt className="text-sm text-muted-foreground">{k}</dt><dd className="font-data text-sm text-right">{val}</dd>
              </div>
            ))}
          </dl>

          <h2 className="eyebrow text-primary mt-16">Provenance</h2>
          <div className="mt-4 grid sm:grid-cols-3 gap-px bg-border">
            <Prov icon={<ShieldCheck className="h-5 w-5" />} k="Service history" val={v.serviceHistory} />
            <Prov icon={<span className="font-data">{v.previousOwners}</span>} k="Previous owners" val={v.previousOwners === 0 ? "Delivery mileage" : `${v.previousOwners} recorded keeper${v.previousOwners === 1 ? "" : "s"}`} />
            <Prov icon={<Leaf className="h-5 w-5" />} k="ULEZ" val={v.ulezCompliant ? "ULEZ compliant" : "Not ULEZ compliant"} />
          </div>

          <h2 className="eyebrow text-primary mt-16">Specification highlights</h2>
          <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3" data-testid="list-features">
            {v.features.map((f) => <li key={f} className="flex gap-3 text-sm"><Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />{f}</li>)}
          </ul>
        </div>
        <aside className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <FinanceCalculator price={v.priceGbp} compact />
        </aside>
      </section>

      <section id="enquire" className="max-w-[1400px] mx-auto px-6 mt-24 grid lg:grid-cols-12 gap-12 scroll-mt-28">
        <div className="lg:col-span-4">
          <p className="eyebrow text-primary">Enquire</p>
          <h2 className="font-display text-3xl md:text-4xl text-white mt-3">See it under the lights</h2>
          <p className="text-muted-foreground mt-4">{v.status === "sold" ? "This car has been sold, but we can source something similar." : v.status === "reserved" ? "Currently reserved. Register interest in case circumstances change." : "Request a private viewing, a finance quote, or a part-exchange valuation."}</p>
        </div>
        <div className="lg:col-span-8"><EnquiryForm vehicleId={v.id} vehicleTitle={title} /></div>
      </section>
    </>
  );
}

function Prov({ icon, k, val }: { icon: React.ReactNode; k: string; val: string }) {
  return (
    <div className="bg-card p-5">
      <div className="h-9 w-9 grid place-items-center bg-muted text-primary">{icon}</div>
      <p className="eyebrow text-muted-foreground mt-4">{k}</p>
      <p className="mt-1 text-sm">{val}</p>
    </div>
  );
}
