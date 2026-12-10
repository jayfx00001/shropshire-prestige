import { Link } from "wouter";

export default function NotFound() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-28 grid md:grid-cols-2 gap-12 items-center">
      <div className="aspect-[4/3] bg-secondary relative overflow-hidden grid place-items-center">
        <div className="absolute top-8 inset-x-12 led-line" />
        <span className="font-display text-[10rem] leading-none text-secondary-foreground/15">404</span>
        <span className="absolute bottom-6 left-6 plate">N0 PAGE</span>
      </div>
      <div>
        <p className="eyebrow text-primary">Empty bay</p>
        <h1 className="font-display text-5xl text-white mt-4">Nothing parked here.</h1>
        <p className="text-muted-foreground mt-4 max-w-md">The page you're looking for has moved, or never arrived. The rest of the collection is just through here.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/stock" className="btn-red" data-testid="link-404-stock">Showroom stock</Link>
          <Link href="/" className="btn-dark" data-testid="link-404-home">Home</Link>
        </div>
      </div>
    </section>
  );
}
