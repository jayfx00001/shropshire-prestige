import { useMemo } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import type { EnquiryInputEnquiryType } from "@workspace/api-client-react";
import { PageHeader } from "@/components/site-layout";
import { EnquiryForm } from "@/components/enquiry-form";
import { dealership } from "@/lib/dealership-config";

export default function Contact() {
  const type = useMemo(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    return (["viewing", "finance", "part_exchange", "general"].includes(t ?? "") ? t : "general") as EnquiryInputEnquiryType;
  }, []);

  return (
    <>
      <PageHeader eyebrow="Visit us" title="Viewing by appointment in Shropshire"
        intro="Viewings are strictly by appointment. Tell us when suits and which car you'd like to see, and we'll confirm a private slot." />
      <section className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-14">
        <aside className="lg:col-span-4 space-y-px bg-border self-start">
          <Detail icon={<MapPin className="h-4 w-4" />} label="Location" testid="text-contact-address">
            {dealership.addressLines.map((l) => <span key={l} className="block text-base font-normal leading-relaxed">{l}</span>)}
            {dealership.postcode && <span className="block">{dealership.postcode}</span>}
          </Detail>
          <Detail icon={<Phone className="h-4 w-4" />} label="Telephone" testid="text-contact-phone">
            {dealership.phoneHref ? <a href={dealership.phoneHref} className="hover:text-primary">{dealership.phone}</a> : dealership.phone}
          </Detail>
          <Detail icon={<Mail className="h-4 w-4" />} label="Email" testid="text-contact-email">
            <a href={`mailto:${dealership.email}`} className="hover:text-primary whitespace-nowrap text-sm sm:text-[15px]">{dealership.email}</a>
            {dealership.emailIsPlaceholder && <span className="block text-xs text-muted-foreground mt-1">(placeholder)</span>}
          </Detail>
          <Detail icon={<Clock className="h-4 w-4" />} label={dealership.viewingNote} testid="text-contact-hours">
            {dealership.hours.map((h) => <span key={h.days} className="flex justify-between gap-4 text-sm py-1"><span>{h.days}</span><span className="text-muted-foreground text-right">{h.time}</span></span>)}
          </Detail>
        </aside>
        <div className="lg:col-span-8"><EnquiryForm defaultType={type} /></div>
      </section>
    </>
  );
}

function Detail({ icon, label, children, testid }: { icon: React.ReactNode; label: string; children: React.ReactNode; testid: string }) {
  return (
    <div className="bg-card p-6" data-testid={testid}>
      <p className="eyebrow text-primary flex items-center gap-2">{icon}{label}</p>
      <div className="mt-3 text-white font-semibold text-lg leading-snug">{children}</div>
    </div>
  );
}
