import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { dealership } from "@/lib/dealership-config";

const nav = [
  { href: "/stock", label: "Cars for sale" },
  { href: "/finance", label: "Sell your car" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Visit us" },
];

export function Emblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect x="0" y="0" width="40" height="40" fill="#E10A17" />
      <text x="20" y="27" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="17" fill="#fff" letterSpacing="-1">SP</text>
      <rect x="6" y="32" width="28" height="2" fill="#fff" />
    </svg>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" data-testid="link-home">
      <Emblem />
      <span className="leading-none">
        <span className="block font-extrabold uppercase tracking-tight text-white text-[15px] sm:text-base">Shropshire Prestige</span>
        <span className="block text-[9px] tracking-[0.28em] uppercase text-[#9C9C9C] mt-1.5">{dealership.subtitle}</span>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [location]);

  const phoneEl = dealership.phoneHref
    ? <a href={dealership.phoneHref} className="flex items-center gap-2" data-testid="link-phone"><Phone className="h-3.5 w-3.5 text-[#E10A17]" />{dealership.phone}</a>
    : <span className="flex items-center gap-2" data-testid="text-phone"><Phone className="h-3.5 w-3.5 text-[#E10A17]" />{dealership.phone}</span>;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0C0C0C] text-[#F2F2F2]">
      <header className="sticky top-0 z-50 bg-[#0C0C0C]/95 backdrop-blur border-b border-[#1E1E20]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-6">
          <Logo />
          <nav className="hidden lg:flex items-center gap-8 text-[12px] font-semibold uppercase tracking-[0.16em]">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} data-testid={`link-nav-${n.href.slice(1)}`}
                className={`transition-colors hover:text-white ${location.startsWith(n.href) ? "text-white" : "text-[#9C9C9C]"}`}>{n.label}</Link>
            ))}
            <span className="h-5 w-px bg-[#3D3D3D]" />
            <span className="text-white">{phoneEl}</span>
          </nav>
          <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label="Menu" data-testid="button-menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t border-[#1E1E20] bg-[#0C0C0C]">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block px-5 py-4 border-b border-[#1E1E20] uppercase text-sm font-semibold tracking-[0.16em]" data-testid={`link-mobile-${n.href.slice(1)}`}>{n.label}</Link>
            ))}
            <div className="px-5 py-4 uppercase text-sm font-semibold tracking-[0.16em]">{phoneEl}</div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[#242424] bg-[#0C0C0C]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2 max-w-sm">
            <Logo />
            <p className="text-sm text-[#9C9C9C] mt-6 leading-relaxed">Independent specialist in prestige SUVs and 4x4s. Every car hand-picked, prepared and shown in Shropshire by appointment.</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-5">Navigate</p>
            <ul className="space-y-3 text-sm text-[#9C9C9C]">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white" data-testid={`link-footer-${n.href.slice(1)}`}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white mb-5">Location</p>
            <address className="not-italic text-sm text-[#9C9C9C] space-y-1">
              {dealership.addressLines.map((l) => <div key={l}>{l}</div>)}
              {dealership.postcode && <div>{dealership.postcode}</div>}
              <div className="pt-3 text-white">
                {dealership.phoneHref ? <a href={dealership.phoneHref} className="hover:text-[#E10A17]">{dealership.phone}</a> : dealership.phone}
              </div>
              <a href={`mailto:${dealership.email}`} className="block whitespace-nowrap text-xs sm:text-sm hover:text-white">{dealership.email}</a>
            </address>
          </div>
        </div>
        <div className="border-t border-[#242424]">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row gap-3 justify-between text-[11px] text-[#9C9C9C] uppercase tracking-[0.12em]">
            <span>&copy; {new Date().getFullYear()} {dealership.name}. {dealership.companyNote}.</span>
            <span>{dealership.fcaNote}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="max-w-[1400px] mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-12 md:pb-16">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E10A17]">{eyebrow}</p>
      <h1 className="font-display text-4xl md:text-6xl text-white mt-4 max-w-4xl leading-[0.98] rise">{title}</h1>
      {intro && <p className="text-[#9C9C9C] mt-6 max-w-2xl leading-relaxed">{intro}</p>}
    </section>
  );
}
