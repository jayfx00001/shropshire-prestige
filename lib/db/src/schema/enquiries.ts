import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { vehiclesTable } from "./vehicles";

export const enquiriesTable = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  referenceCode: text("reference_code").notNull().unique(),
  vehicleId: integer("vehicle_id").references(() => vehiclesTable.id, {
    onDelete: "set null",
  }),
  vehicleTitle: text("vehicle_title"),
  enquiryType: text("enquiry_type").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  preferredDate: text("preferred_date"),
  partExchangeReg: text("part_exchange_reg"),
  partExchangeMileage: integer("part_exchange_mileage"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertEnquirySchema = createInsertSchema(enquiriesTable).omit({
  id: true,
  createdAt: true,
});
export type InsertEnquiry = z.infer<typeof insertEnquirySchema>;
export type EnquiryRow = typeof enquiriesTable.$inferSelect;
