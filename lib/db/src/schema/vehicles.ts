import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const vehiclesTable = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  variant: text("variant").notNull(),
  year: integer("year").notNull(),
  registrationPlate: text("registration_plate").notNull(),
  priceGbp: integer("price_gbp").notNull(),
  mileage: integer("mileage").notNull(),
  fuelType: text("fuel_type").notNull(),
  transmission: text("transmission").notNull(),
  bodyStyle: text("body_style").notNull(),
  engineSize: text("engine_size").notNull(),
  powerBhp: integer("power_bhp").notNull(),
  drivetrain: text("drivetrain").notNull(),
  exteriorColour: text("exterior_colour").notNull(),
  interiorTrim: text("interior_trim").notNull(),
  doors: integer("doors").notNull(),
  previousOwners: integer("previous_owners").notNull(),
  serviceHistory: text("service_history").notNull(),
  ulezCompliant: boolean("ulez_compliant").notNull().default(true),
  status: text("status").notNull().default("available"),
  featured: boolean("featured").notNull().default(false),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  features: text("features").array().notNull(),
  imageUrl: text("image_url").notNull(),
  galleryImages: text("gallery_images").array().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertVehicleSchema = createInsertSchema(vehiclesTable).omit({
  id: true,
  createdAt: true,
});
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type VehicleRow = typeof vehiclesTable.$inferSelect;
