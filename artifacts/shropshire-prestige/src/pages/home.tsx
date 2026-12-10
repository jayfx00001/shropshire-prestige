import { Link } from "wouter";
import { ArrowRight, ShieldCheck, FileCheck2, Warehouse, Repeat2, Plus } from "lucide-react";
import { useListVehicles, useGetVehicleSummary } from "@workspace/api-client-react";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { VehicleCard, VehicleCardSkeleton } from "@/components/vehicle-card";
import { dealership, imagePath, resolveImage } from "@/lib/dealership-config";

const faqs = [
  { q: "How do viewings work?", a: "Every car is shown strictly by appointment in Shropshire. Book a slot online or by phone and the car will be prepared and waiting for you. There is no pressure; take as long as you need." },
  { q: "Do you take part exchange?", a: "Yes. Send us the registration, mileage and a few photos and we will give you a written part-exchange figure before you travel. We also buy cars outright, with or without a purchase." },
  { q: "How do I know a car's history?", a: "Every car is HPI checked for finance, write-off and stolen markers before it is listed. We verify the service history against the stamps, invoices and manufacturer records, and the full paperwork is on hand at the viewing." },
  { q: "Are you a franchised dealer?", a: "No. Shropshire Prestige is an independent specialist. That means we choose every car ourselves rather than taking what a manufacturer allocates, and we can be candid about each one." },
  { q: "Can you source a particular car for me?", a: "Yes. Tell us the make, model, specification, colour and budget, and we will search our trade network and auctions. We only come back to you with cars we would be happy to stock ourselves." },
];

export default function Home() {
  const { data: summary } = useGetVehicleSummary();
  const { data: featured, isLoading, isError, refetch } = useListVehicles({ featured: true, sort: "featured" });
  const count = summary?.availableCount ?? summary?.totalVehicles ?? 10;
  const hero = featured?.[0];
  const heroImg = hero ? resolveImage(hero.imageUrl) : imagePath("stock/sp-01.jpg");

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[600px] md:min-h-[calc(100dvh-5rem)] overflow-hidden bg-[#0C0C0C] flex items-center">
        <img src={heroImg} alt="Shropshire Prestige" className="absolute inset-0 h-full w-full object-cover object-center" data-testid="img-hero" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/80 via-[#0C0C0C]/65 to-[#0C0C0C]" />
        <div className="relative w-full max-w-[1400px] mx-auto px-5 md:px-8 py-14 md:py-24">
          <div className="max-w-2xl rise">
            <h1 className="font-display text-white text-2xl sm:text-3xl md:text-[42px] leading-[1.1]">Prestige, SUV's, 4x4's. Selectively sourced, impeccably presented.</h1>
            <div className="mt-6 space-y-4 text-[#E0E0E0] text-sm sm:text-base leading-relaxed">
              <p>Shropshire Prestige is an independent specialist in hand-selected prestige vehicles. We carefully source each vehicle based on its condition, provenance and service history, ensuring it meets our exacting standards.</p>
              <p>Every vehicle is meticulously prepared and presented with pride, reflecting our commitment to quality and attention to detail.</p>
              <p>Based in the heart of Shropshire, we offer a personal, relaxed and professional buying experience.</p>
              <p className="text-white font-semibold">Exclusively by appointment.</p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/stock" className="btn-red" data-testid="button-hero-stock">See all {count} cars</Link>
              <Link href="/contact" className="btn-dark" data-testid="button-source">Can't see it? We'll source it</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED STOCK */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pt-12 pb-20 md:pt-16 md:pb-28">
        {isError ? (
          <div className="bg-[#171717] border border-[#242424] p-10 text-center">
            <p className="uppercase font-bold text-white">Stock couldn't be loaded</p>
            <button onClick={() => refetch()} className="btn-dark mt-6" data-testid="button-retry">Try again</button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {isLoading ? Array.from({ length: 6 }).map((_, i) => <VehicleCardSkeleton key={i} />) : featured?.slice(0, 6).map((v, i) => <VehicleCard key={v.id} vehicle={v} index={i} />)}
          </div>
        )}
      </section>

      {/* STORY */}
      <section className="border-t border-[#242424]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[360px] lg:min-h-[620px]">
            <img src={imagePath("unit-bay.jpg")} alt="Shropshire Prestige showroom" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="px-5 md:px-14 xl:px-20 py-16 md:py-24 flex flex-col justify-center max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl text-white">Selected with care. Presented with pride.</h2>
            <div className="mt-6 space-y-4 text-[#9C9C9C] leading-relaxed">
              <p>An independent prestige and 4x4 specialist based in the heart of Shropshire.</p>
              <p>We believe exceptional vehicles deserve exceptional attention to detail. Every car is individually selected for its quality, specification, condition and history, before being carefully prepared for its next owner.</p>
              <p>Viewings are exclusively by private appointment, offering a discreet, unhurried and personal buying experience.</p>
            </div>
            <blockquote className="border-l-2 border-[#E10A17] pl-5 mt-8 text-white text-lg font-medium leading-snug">“Quality over quantity. Always.”</blockquote>
            <div className="mt-10"><Link href="/about" className="btn-dark" data-testid="button-our-story">About Shropshire Prestige <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      {/* STANDARDS */}
      <section className="bg-[#171717] border-y border-[#242424]">
        <div className="max-w-[1400px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, t: "HPI checked", d: "Finance, write-off and theft markers cleared on every car." },
            { icon: FileCheck2, t: "Service history verified", d: "Stamps and invoices checked against manufacturer records." },
            { icon: Warehouse, t: "Private viewings", d: "One-to-one appointments tailored around your schedule." },
            { icon: Repeat2, t: "Part exchange welcome", d: "Written figure agreed before you travel." },
          ].map(({ icon: Icon, t, d }, i) => (
            <div key={t} className={`px-6 md:px-8 py-10 ${i ? "border-t sm:border-t-0 sm:border-l border-[#242424]" : ""}`}>
              <Icon className="h-6 w-6 text-[#E10A17]" />
              <p className="uppercase font-bold text-white mt-5 tracking-tight">{t}</p>
              <p className="text-sm text-[#9C9C9C] mt-2 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ACTION TILES */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-5">
        {[
          { t: "Sell your car", d: "A straight offer on your prestige SUV or 4x4, with or without a purchase.", img: "unit-detail.jpg", id: "sell" },
          { t: "Finance & sourcing", d: "HP and PCP quotes, plus a free search for the exact spec you're after.", img: "hero.jpg", id: "finance" },
        ].map((x) => (
          <Link key={x.id} href="/finance" className="group relative block aspect-[16/10] md:aspect-[4/3] xl:aspect-[16/10] overflow-hidden bg-[#171717]" data-testid={`link-tile-${x.id}`}>
            <img src={imagePath(x.img)} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <h3 className="font-display text-3xl md:text-4xl text-white">{x.t}</h3>
              <p className="text-[#F2F2F2]/80 mt-3 max-w-md text-sm leading-relaxed">{x.d}</p>
              <span className="inline-flex items-center gap-2 mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">Find out more <ArrowRight className="h-4 w-4 text-[#E10A17] transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
        ))}
      </section>

      {/* VIEWING */}
      <section className="border-t border-[#242424]">
        <div className="grid lg:grid-cols-2">
          <div className="px-5 md:px-14 xl:px-20 py-16 md:py-24 order-2 lg:order-1">
            <h2 className="font-display text-4xl md:text-5xl text-white">Viewing by appointment in Shropshire</h2>
            <div className="mt-10 max-w-md">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9C9C9C] mb-3">Location</p>
              <address className="not-italic text-white leading-relaxed space-y-2">{dealership.addressLines.map((l) => <div key={l}>{l}</div>)}{dealership.postcode && <div>{dealership.postcode}</div>}</address>
            </div>
            <div className="mt-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9C9C9C] mb-3">Opening hours (TBC)</p>
              <ul className="text-sm divide-y divide-[#242424] max-w-md">
                {dealership.hours.map((h) => <li key={h.days} className="flex justify-between gap-4 py-2"><span className="text-white">{h.days}</span><span className="text-[#9C9C9C] text-right">{h.time}</span></li>)}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 mt-10">
              <Link href="/contact" className="btn-red" data-testid="button-book-viewing">Book a viewing</Link>
              <Link href="/contact" className="btn-dark" data-testid="button-contact">Contact us</Link>
            </div>
          </div>
          <div className="relative min-h-[360px] order-1 lg:order-2">
            <img src={imagePath("unit-interior.jpg")} alt="Shropshire Prestige showroom" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[1000px] mx-auto px-5 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-4xl md:text-5xl text-white mb-10">Questions buyers ask</h2>
        <Accordion type="single" collapsible className="border-t border-[#242424]">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-b border-[#242424]">
              <AccordionPrimitive.Header className="flex">
                <AccordionPrimitive.Trigger data-testid={`button-faq-${i}`} className="group flex flex-1 items-center justify-between gap-6 py-6 text-left uppercase font-bold text-white tracking-tight hover:text-[#E10A17] transition-colors">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-[#E10A17] transition-transform duration-300 group-data-[state=open]:rotate-45" />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionContent className="text-[#9C9C9C] leading-relaxed pb-6 max-w-3xl">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
