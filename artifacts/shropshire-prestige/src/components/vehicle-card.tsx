import { Link } from "wouter";
import type { Vehicle } from "@workspace/api-client-react";
import { gbp, resolveImage } from "@/lib/dealership-config";

export function vehicleTitle(v: Vehicle) {
  return `${v.make} ${v.model}`;
}

export function VehicleCard({ vehicle: v, index = 0 }: { vehicle: Vehicle; index?: number }) {
  return (
    <Link href={`/stock/${v.slug}`} data-testid={`card-vehicle-${v.id}`}
      className="group block bg-[#171717] hover:bg-[#262626] transition-colors rise" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0C0C0C]">
        <img src={resolveImage(v.imageUrl)} alt={`${v.make} ${v.model}`} loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {v.status !== "available" && (
          <span className="absolute top-0 left-0 bg-[#E10A17] text-white text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1.5">{v.status}</span>
        )}
      </div>
      <div className="p-5 md:p-6">
        <h3 className="uppercase font-bold text-white text-[15px] tracking-tight leading-snug">{v.make} {v.model}</h3>
        <p className="text-[13px] text-[#9C9C9C] mt-1 truncate">{v.variant}</p>
        <div className="h-px bg-[#3D3D3D] my-4" />
        <div className="flex items-end justify-between gap-3">
          <p className="text-[13px] text-[#9C9C9C]">{v.year} &middot; {v.engineSize} &middot; {v.mileage.toLocaleString("en-GB")} miles</p>
          <p className="text-lg font-extrabold text-white whitespace-nowrap" data-testid={`text-price-${v.id}`}>{gbp(v.priceGbp)}</p>
        </div>
      </div>
    </Link>
  );
}

export function VehicleCardSkeleton() {
  return (
    <div className="bg-[#171717]">
      <div className="aspect-[16/10] bg-[#262626] animate-pulse" />
      <div className="p-6 space-y-3">
        <div className="h-4 w-2/3 bg-[#262626] animate-pulse" />
        <div className="h-3 w-1/2 bg-[#262626] animate-pulse" />
        <div className="h-px bg-[#3D3D3D]" />
        <div className="h-4 w-full bg-[#262626] animate-pulse" />
      </div>
    </div>
  );
}

export function StatusTag({ status }: { status: Vehicle["status"] }) {
  const cls = status === "available" ? "bg-[#262626] text-white border border-[#3D3D3D]" : "bg-[#E10A17] text-white";
  return <span className={`${cls} text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1`} data-testid="status-vehicle">{status}</span>;
}
