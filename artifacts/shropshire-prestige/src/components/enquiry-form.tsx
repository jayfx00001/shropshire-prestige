import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { useCreateEnquiry, type Enquiry, type EnquiryInputEnquiryType } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { dealership } from "@/lib/dealership-config";

const schema = z.object({
  enquiryType: z.enum(["viewing", "finance", "part_exchange", "general"]),
  name: z.string().min(1, "Please tell us your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  preferredDate: z.string().optional(),
  partExchangeReg: z.string().optional(),
  partExchangeMileage: z.string().optional(),
  message: z.string().min(1, "A short message helps us prepare"),
});
type Values = z.infer<typeof schema>;

const labels: Record<EnquiryInputEnquiryType, string> = {
  viewing: "Private viewing",
  finance: "Finance",
  part_exchange: "Part-exchange",
  general: "General",
};

const fieldCls = "rounded-none bg-transparent border-0 border-b border-input px-0 h-11 focus-visible:ring-0 focus-visible:border-primary transition-colors shadow-none";

export function EnquiryForm({ vehicleId = null, vehicleTitle = null, defaultType = "viewing", types = ["viewing", "finance", "part_exchange", "general"] }: {
  vehicleId?: number | null; vehicleTitle?: string | null; defaultType?: EnquiryInputEnquiryType; types?: EnquiryInputEnquiryType[];
}) {
  const { toast } = useToast();
  const create = useCreateEnquiry();
  const [done, setDone] = useState<Enquiry | null>(null);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { enquiryType: defaultType, name: "", email: "", phone: "", preferredDate: "", partExchangeReg: "", partExchangeMileage: "", message: vehicleTitle ? `I'd like to arrange a private viewing of the ${vehicleTitle}.` : "" },
  });
  const type = form.watch("enquiryType");

  const onSubmit = (v: Values) => {
    create.mutate({
      data: {
        vehicleId, vehicleTitle, enquiryType: v.enquiryType, name: v.name, email: v.email,
        phone: v.phone || null, preferredDate: v.preferredDate || null,
        partExchangeReg: v.partExchangeReg ? v.partExchangeReg.toUpperCase() : null,
        partExchangeMileage: v.partExchangeMileage ? Number(v.partExchangeMileage) : null,
        message: v.message,
      },
    }, {
      onSuccess: (e) => { setDone(e); form.reset(); },
      onError: () => toast({ title: "We couldn't send that", description: "Please try again, or contact us directly.", variant: "destructive" }),
    });
  };

  if (done) {
    return (
      <div className="border border-primary/30 bg-card p-8 md:p-10 rise" data-testid="status-enquiry-success">
        <div className="h-12 w-12 bg-primary text-primary-foreground grid place-items-center"><Check /></div>
        <p className="eyebrow text-primary mt-6">Enquiry received</p>
        <h3 className="font-display text-3xl text-white mt-2">Thank you, we'll be in touch.</h3>
        <p className="text-muted-foreground mt-3 max-w-md">A member of the team will reply personally to confirm details{done.enquiryType === "viewing" ? " and your viewing appointment" : ""}. Please quote your reference in any correspondence.</p>
        <div className="mt-6 inline-flex items-center gap-3 border px-4 py-3">
          <span className="eyebrow text-muted-foreground">Reference</span>
          <span className="font-data text-lg" data-testid="text-reference">{done.referenceCode}</span>
        </div>
        <div><button onClick={() => setDone(null)} className="mt-6 text-sm underline underline-offset-4 hover:text-primary" data-testid="button-new-enquiry">Send another enquiry</button></div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7" data-testid="form-enquiry">
        {vehicleTitle && <p className="text-sm">Regarding: <span className="font-semibold">{vehicleTitle}</span></p>}
        {types.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <button type="button" key={t} onClick={() => form.setValue("enquiryType", t)} data-testid={`button-type-${t}`}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] border transition-all duration-300 ${type === t ? "bg-[#E10A17] text-white border-[#E10A17]" : "border-border hover:border-foreground/40"}`}>{labels[t]}</button>
            ))}
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
          <TextField form={form} name="name" label="Full name" testid="input-name" />
          <TextField form={form} name="email" label="Email" type="email" testid="input-email" />
          <TextField form={form} name="phone" label="Phone (optional)" testid="input-phone" />
          {type === "viewing" && <TextField form={form} name="preferredDate" label="Preferred viewing date" type="date" testid="input-date" />}
          {(type === "part_exchange" || type === "finance") && (
            <>
              <TextField form={form} name="partExchangeReg" label="Part-exchange registration" testid="input-px-reg" plate />
              <TextField form={form} name="partExchangeMileage" label="Part-exchange mileage" type="number" testid="input-px-mileage" />
            </>
          )}
        </div>
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem>
            <FormLabel className="eyebrow text-muted-foreground">Message</FormLabel>
            <FormControl><Textarea rows={4} {...field} className="rounded-none bg-transparent border-input focus-visible:ring-0 focus-visible:border-primary" data-testid="input-message" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <p className="text-xs text-muted-foreground max-w-xs">{dealership.viewingNote}. We reply personally, usually the same working day.</p>
          <button type="submit" disabled={create.isPending} data-testid="button-submit-enquiry"
            className="group btn-red disabled:opacity-60">
            {create.isPending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>Send enquiry <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
          </button>
        </div>
      </form>
    </Form>
  );
}

function TextField({ form, name, label, type = "text", testid, plate }: { form: ReturnType<typeof useForm<Values>>; name: keyof Values; label: string; type?: string; testid: string; plate?: boolean }) {
  return (
    <FormField control={form.control} name={name} render={({ field }) => (
      <FormItem>
        <FormLabel className="eyebrow text-muted-foreground">{label}</FormLabel>
        <FormControl><Input type={type} {...field} value={field.value ?? ""} className={`${fieldCls} ${plate ? "font-data uppercase tracking-widest" : ""}`} data-testid={testid} /></FormControl>
        <FormMessage />
      </FormItem>
    )} />
  );
}
