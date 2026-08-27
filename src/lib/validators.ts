import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  totp: z.string().min(6).max(8).optional(),
});

export const trackEventSchema = z.object({
  type: z.enum([
    "PAGE_VIEW",
    "PRODUCT_VIEW",
    "WHATSAPP_CLICK",
    "COUPON_MENTIONED",
    "SALE_CREATED_MANUAL",
    "SALE_PAID",
    "SALE_DELIVERED",
    "SALE_CANCELED",
    "STOCK_OUT",
    "PROMO_APPLIED",
  ]),
  productId: z.string().optional(),
  variantId: z.string().optional(),
  leadCode: z.string().optional(),
  path: z.string().optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
});

export const createProductSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  brand: z.string().min(2),
  imageUrl: z.string().url().optional(),
  description: z.string().min(8),
  gender: z.string().min(2),
  variants: z
    .array(
      z.object({
        name: z.string().min(1),
        sizeMl: z.number().int().positive(),
        sku: z.string().min(2),
        stock: z.number().int().min(0),
        costCop: z.number().int().min(0),
        priceCop: z.number().int().min(0),
      }),
    )
    .min(1),
});

export const createSaleSchema = z.object({
  customerName: z.string().min(2),
  customerPhone: z.string().min(7),
  city: z.string().optional(),
  paymentType: z.enum(["ADVANCE_PAYMENT", "COD_MEDELLIN", "COD_NATIONAL"]),
  variantId: z.string().min(2),
  quantity: z.number().int().positive(),
  couponCode: z.string().optional(),
  shippingCop: z.number().int().min(0).optional(),
  notes: z.string().optional(),
  leadCode: z.string().optional(),
});

export const createCouponSchema = z.object({
  code: z.string().min(3).max(30),
  type: z.enum(["PERCENT", "FIXED"]),
  value: z.number().int().positive(),
  maxUses: z.number().int().positive().optional(),
  startsAt: z.string().datetime().optional(),
  endsAt: z.string().datetime().optional(),
});
