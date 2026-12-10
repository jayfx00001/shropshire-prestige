// Central dealership details. Update these values once real contact details are confirmed.
export const dealership = {
  name: "Shropshire Prestige",
  domain: "shropshireprestige.co.uk",
  websiteUrl: "https://shropshireprestige.co.uk",
  tagline: "Prestige, SUV's, 4x4's. Selectively sourced, impeccably presented.",
  subtitle: "Prestige & 4x4 · Shropshire",
  travelTimes: [
    { place: "Shrewsbury", time: "TBC mins" },
    { place: "Telford", time: "TBC mins" },
    { place: "Chester", time: "TBC mins" },
    { place: "Birmingham", time: "TBC mins" },
  ],
  fcaNote: "FCA authorisation and company registration details TBC.",
  addressLines: [
    "We are discreetly located very close to Cleobury Mortimer.",
    "Please call to make an appointment.",
  ],
  postcode: "",
  phone: "07970 942731",
  phoneHref: "tel:+447970942731",
  email: "enquiries@shropshireprestige.co.uk",
  emailIsPlaceholder: false,
  viewingNote: "Viewings by Appointment",
  hours: [
    { days: "Monday – Friday", time: "By appointment, 9:00 – 18:00" },
    { days: "Saturday", time: "By appointment, 10:00 – 16:00" },
    { days: "Sunday", time: "Closed, except pre-arranged handovers" },
  ],
  companyNote: "Registered company details TBC",
  financeNote:
    "Finance figures are illustrative only and subject to status. Shropshire Prestige is a credit broker, not a lender. Full FCA details to be confirmed.",
} as const;

export const imagePath = (file: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/images/${file}`;

export const resolveImage = (url: string) => {
  if (!url) return imagePath("unit-bay.jpg");
  if (/^https?:\/\//.test(url) || url.startsWith("data:")) return url;
  if (url.startsWith("/")) return `${import.meta.env.BASE_URL.replace(/\/$/, "")}${url}`;
  return url;
};

export const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);
export const gbp2 = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
export const miles = (n: number) => `${new Intl.NumberFormat("en-GB").format(n)} miles`;

export type FinanceType = "HP" | "PCP";
export function estimateFinance(price: number, deposit: number, months: number, apr: number, type: FinanceType, annualMileage = 8000) {
  const principal = Math.max(price - deposit, 0);
  const r = Math.pow(1 + apr / 100, 1 / 12) - 1;
  const baseGfv = { 24: 0.55, 36: 0.46, 48: 0.39, 60: 0.33 }[months as 24 | 36 | 48 | 60] ?? 0.42;
  const balloon = type === "PCP" ? Math.round(price * Math.max(baseGfv - (annualMileage - 8000) / 100000, 0.2)) : 0;
  const pv = principal - balloon / Math.pow(1 + r, months);
  const monthly = r === 0 ? pv / months : (pv * r) / (1 - Math.pow(1 + r, -months));
  const total = monthly * months + balloon + deposit;
  return { monthly: Math.max(monthly, 0), balloon, total, credit: principal, interest: total - price };
}
