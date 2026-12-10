import { Router, type IRouter } from "express";
import { and, asc, desc, eq, gte, ilike, lte, or } from "drizzle-orm";
import { db, vehiclesTable, type VehicleRow } from "@workspace/db";
import {
  ListVehiclesQueryParams,
  ListVehiclesResponse,
  GetVehicleSummaryResponse,
  GetVehicleBySlugParams,
  GetVehicleBySlugResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function serializeVehicle(row: VehicleRow) {
  return {
    id: row.id,
    slug: row.slug,
    make: row.make,
    model: row.model,
    variant: row.variant,
    year: row.year,
    registrationPlate: row.registrationPlate,
    priceGbp: row.priceGbp,
    mileage: row.mileage,
    fuelType: row.fuelType,
    transmission: row.transmission,
    bodyStyle: row.bodyStyle,
    engineSize: row.engineSize,
    powerBhp: row.powerBhp,
    drivetrain: row.drivetrain,
    exteriorColour: row.exteriorColour,
    interiorTrim: row.interiorTrim,
    doors: row.doors,
    previousOwners: row.previousOwners,
    serviceHistory: row.serviceHistory,
    ulezCompliant: row.ulezCompliant,
    status: row.status as "available" | "reserved" | "sold",
    featured: row.featured,
    summary: row.summary,
    description: row.description,
    features: row.features,
    imageUrl: row.imageUrl,
    galleryImages: row.galleryImages,
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/vehicles/summary", async (_req, res): Promise<void> => {
  const allVehicles = await db.select().from(vehiclesTable);

  const totalVehicles = allVehicles.length;
  const availableCount = allVehicles.filter(
    (v) => v.status === "available",
  ).length;
  const prices = allVehicles.map((v) => v.priceGbp);
  const minPriceGbp = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPriceGbp = prices.length > 0 ? Math.max(...prices) : 0;
  const averageMileage =
    totalVehicles > 0
      ? Math.round(
          allVehicles.reduce((sum, v) => sum + v.mileage, 0) / totalVehicles,
        )
      : 0;

  const countBy = (getter: (v: VehicleRow) => string) => {
    const map = new Map<string, number>();
    for (const v of allVehicles) {
      const key = getter(v);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  };

  const payload = {
    totalVehicles,
    availableCount,
    minPriceGbp,
    maxPriceGbp,
    averageMileage,
    makes: countBy((v) => v.make),
    bodyStyles: countBy((v) => v.bodyStyle),
    fuelTypes: countBy((v) => v.fuelType),
  };

  res.json(GetVehicleSummaryResponse.parse(payload));
});

router.get("/vehicles", async (req, res): Promise<void> => {
  const parsed = ListVehiclesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid vehicle query");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const {
    search,
    make,
    bodyStyle,
    fuelType,
    minPrice,
    maxPrice,
    featured,
    sort,
  } = parsed.data;

  const conditions = [];

  if (search && search.trim().length > 0) {
    const pattern = `%${search.trim()}%`;
    conditions.push(
      or(
        ilike(vehiclesTable.make, pattern),
        ilike(vehiclesTable.model, pattern),
        ilike(vehiclesTable.variant, pattern),
        ilike(vehiclesTable.exteriorColour, pattern),
        ilike(vehiclesTable.bodyStyle, pattern),
      ),
    );
  }

  if (make && make.trim().length > 0) {
    conditions.push(eq(vehiclesTable.make, make.trim()));
  }

  if (bodyStyle && bodyStyle.trim().length > 0) {
    conditions.push(eq(vehiclesTable.bodyStyle, bodyStyle.trim()));
  }

  if (fuelType && fuelType.trim().length > 0) {
    conditions.push(eq(vehiclesTable.fuelType, fuelType.trim()));
  }

  if (minPrice !== undefined) {
    conditions.push(gte(vehiclesTable.priceGbp, minPrice));
  }

  if (maxPrice !== undefined) {
    conditions.push(lte(vehiclesTable.priceGbp, maxPrice));
  }

  if (featured !== undefined) {
    conditions.push(eq(vehiclesTable.featured, featured));
  }

  const orderBy = (() => {
    switch (sort) {
      case "price_asc":
        return [asc(vehiclesTable.priceGbp), asc(vehiclesTable.id)];
      case "price_desc":
        return [desc(vehiclesTable.priceGbp), asc(vehiclesTable.id)];
      case "mileage_asc":
        return [asc(vehiclesTable.mileage), asc(vehiclesTable.id)];
      case "year_desc":
        return [desc(vehiclesTable.year), desc(vehiclesTable.priceGbp)];
      case "featured":
      default:
        return [desc(vehiclesTable.featured), asc(vehiclesTable.id)];
    }
  })();

  const rows = await db
    .select()
    .from(vehiclesTable)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(...orderBy);

  res.json(ListVehiclesResponse.parse(rows.map(serializeVehicle)));
});

router.get("/vehicles/:slug", async (req, res): Promise<void> => {
  const params = GetVehicleBySlugParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db
    .select()
    .from(vehiclesTable)
    .where(eq(vehiclesTable.slug, params.data.slug));

  if (!row) {
    res.status(404).json({ error: "Vehicle not found" });
    return;
  }

  res.json(GetVehicleBySlugResponse.parse(serializeVehicle(row)));
});

export default router;
