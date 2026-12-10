import crypto from "node:crypto";
import { Router, type IRouter } from "express";
import { db, enquiriesTable } from "@workspace/db";
import { CreateEnquiryBody, CreateEnquiryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

function generateReferenceCode(): string {
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `SP-${suffix}`;
}

router.post("/enquiries", async (req, res): Promise<void> => {
  const parsed = CreateEnquiryBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid enquiry payload");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const referenceCode = generateReferenceCode();
  const [created] = await db
    .insert(enquiriesTable)
    .values({
      referenceCode,
      vehicleId: parsed.data.vehicleId ?? null,
      vehicleTitle: parsed.data.vehicleTitle ?? null,
      enquiryType: parsed.data.enquiryType,
      name: parsed.data.name.trim(),
      email: parsed.data.email.trim(),
      phone: parsed.data.phone ?? null,
      preferredDate: parsed.data.preferredDate ?? null,
      partExchangeReg: parsed.data.partExchangeReg ?? null,
      partExchangeMileage: parsed.data.partExchangeMileage ?? null,
      message: parsed.data.message.trim(),
    })
    .returning();

  req.log.info(
    { enquiryId: created.id, referenceCode, enquiryType: created.enquiryType },
    "Created customer enquiry",
  );

  res.status(201).json(
    CreateEnquiryResponse.parse({
      id: created.id,
      referenceCode: created.referenceCode,
      vehicleId: created.vehicleId,
      vehicleTitle: created.vehicleTitle,
      enquiryType: created.enquiryType as
        | "viewing"
        | "finance"
        | "part_exchange"
        | "general",
      name: created.name,
      email: created.email,
      phone: created.phone,
      preferredDate: created.preferredDate,
      partExchangeReg: created.partExchangeReg,
      partExchangeMileage: created.partExchangeMileage,
      message: created.message,
      createdAt: created.createdAt.toISOString(),
    }),
  );
});

export default router;
