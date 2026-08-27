import { prisma } from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/env";
import { createLeadCode } from "@/lib/whatsapp";
import type { Prisma } from "@prisma/client";

type TrackInput = {
  type:
    | "PAGE_VIEW"
    | "PRODUCT_VIEW"
    | "WHATSAPP_CLICK"
    | "COUPON_MENTIONED"
    | "SALE_CREATED_MANUAL"
    | "SALE_PAID"
    | "SALE_DELIVERED"
    | "SALE_CANCELED"
    | "STOCK_OUT"
    | "PROMO_APPLIED";
  productId?: string;
  variantId?: string;
  leadCode?: string;
  path?: string;
  meta?: Record<string, unknown>;
};

export async function trackEvent(input: TrackInput): Promise<{ ok: boolean; leadCode?: string }> {
  if (!isDatabaseConfigured) {
    const leadCode = input.type === "WHATSAPP_CLICK" ? input.leadCode ?? createLeadCode() : undefined;
    return { ok: true, leadCode };
  }

  try {
    let leadCode = input.leadCode;

    if (input.type === "WHATSAPP_CLICK") {
      leadCode = leadCode ?? createLeadCode();
      await prisma.lead.upsert({
        where: { code: leadCode },
        update: {
          productId: input.productId,
          variantId: input.variantId,
          clickedAt: new Date(),
        },
        create: {
          code: leadCode,
          productId: input.productId,
          variantId: input.variantId,
          source: "web",
        },
      });
    }

    await prisma.event.create({
      data: {
        type: input.type,
        productId: input.productId,
        variantId: input.variantId,
        leadCode,
        path: input.path,
        meta: input.meta as Prisma.InputJsonValue | undefined,
      },
    });

    return { ok: true, leadCode };
  } catch {
    return { ok: false };
  }
}
