import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/site-layout";
import { imagePath } from "@/lib/dealership-config";

const standards: { title: string; paragraphs: string[] }[] = [
  {
    title: "Comprehensive vehicle inspection",
    paragraphs: [
      "Every vehicle undergoes a thorough, documented multi-point inspection, including a detailed examination on a vehicle lift.",
      "Our inspection covers the engine, transmission, braking system, steering, suspension, tyres, wheels, fluid levels, electrical systems and onboard diagnostics. Particular attention is given to the underbody, structural integrity, signs of corrosion, fluid leaks and previous repairs.",
      "A road test is also undertaken to assess driving performance, handling, braking and overall refinement.",
      "Any identified issues are assessed and addressed as necessary during our preparation process, ensuring every vehicle meets the standards expected of Shropshire Prestige.",
    ],
  },
  {
    title: "Paperwork",
    paragraphs: ["HPI clear, MOT history checked, service book verified against invoices where held."],
  },
  {
    title: "Paint & interior",
    paragraphs: ["Decontamination wash, machine enhancement where needed, leather cleaned and fed, glass polished."],
  },
  {
    title: "Photography",
    paragraphs: ["Shot in-bay under the same linear lighting you'll view it under. What you see online is what's waiting."],
  },
  {
    title: "Handover",
    paragraphs: ["Fuelled, valeted and explained. Collection in Shropshire, or delivered on a covered transporter."],
  },
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="Independently run, selectively sourced, impeccably presented"
        intro="Shropshire Prestige is an independent prestige SUV and 4x4 specialist near Shrewsbury, offering a hand-picked selection of vehicles prepared to an exacting standard." />
      <section className="max-w-[1400px] mx-auto px-6">
        <img src={imagePath("unit-interior.jpg")} alt="Shropshire Prestige showroom" className="w-full aspect-[16/9] md:aspect-[21/9] object-cover rise" />
      </section>
      <section className="max-w-[1400px] mx-auto px-6 mt-24 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <h2 className="font-display text-4xl md:text-5xl text-white leading-[0.95]">Exceptional standards. A personal approach.</h2>
        </div>
        <div className="md:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
          <p>At Shropshire Prestige, quality takes precedence over quantity. Every vehicle is individually selected for its condition, specification and provenance, reflecting our passion for exceptional cars and attention to detail.</p>
          <p>Each vehicle is thoroughly inspected, professionally detailed and meticulously prepared to meet our exacting standards.</p>
          <p>We operate exclusively by private appointment, allowing us to offer a more considered and personal buying experience. Your chosen vehicle, together with its supporting history and documentation, will be ready for your arrival.</p>
          <p>With our undivided attention and no unnecessary sales pressure, you are free to explore the vehicle at your leisure and make your decision with complete confidence.</p>
        </div>
      </section>
      <section className="mt-28 bg-[#171717] border-y border-[#242424] text-secondary-foreground">
        <div className="max-w-[1400px] mx-auto px-6 py-24 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <p className="eyebrow text-accent">Preparation standard</p>
            <h2 className="font-display text-3xl md:text-4xl text-white mt-3">Five stages before a car is offered.</h2>
            <img src={imagePath("unit-detail.jpg")} alt="Shropshire Prestige detailing" className="mt-10 w-full aspect-square object-cover" loading="lazy" />
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {standards.map(({ title, paragraphs }, i) => (
              <li key={title} className="grid grid-cols-[3.5rem_1fr] gap-4 py-7 border-t border-white/10 rise" style={{ animationDelay: `${i * 80}ms` }}>
                <span className="font-data text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl text-white">{title}</h3>
                  <div className="text-secondary-foreground/65 mt-2 space-y-3 leading-relaxed">
                    {paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="max-w-[1400px] mx-auto px-6 mt-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <h2 className="font-display text-4xl md:text-5xl text-white max-w-2xl">Arrange a private viewing in Shropshire.</h2>
        <Link href="/contact?type=viewing" className="group btn-red" data-testid="link-about-book">Book a private viewing <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
      </section>
    </>
  );
}
