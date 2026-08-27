import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/env";
import { applyCoupon, calculateFinancialSummary } from "@/lib/finance";
import { trackEvent } from "@/lib/analytics";
import { createSaleSchema } from "@/lib/validators";
import { sampleCoupons, sampleProducts } from "@/lib/sample-data";

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createSaleSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Payload invalido", issues: parsed.error.issues }, { status: 400 });
  }

  if (!isDatabaseConfigured) {
    const variants = sampleProducts.flatMap((product) => product.variants);
    const variant = variants.find((item) => item.id === parsed.data.variantId);
    if (!variant) {
      return NextResponse.json({ error: "Variante no encontrada" }, { status: 404 });
    }

    const couponCode = parsed.data.couponCode?.toUpperCase();
    const coupon = couponCode
      ? sampleCoupons.find((item) => item.code === couponCode) ?? null
      : null;

    const subtotalCop = parsed.data.quantity * variant.priceCop;
    const discountCop = applyCoupon(subtotalCop, coupon);
    const summary = calculateFinancialSummary({
      quantity: parsed.data.quantity,
      unitPriceCop: variant.priceCop,
      unitCostCop: variant.costCop,
      discountCop,
      shippingCop: parsed.data.shippingCop ?? 0,
    });

    await trackEvent({ type: "SALE_CREATED_MANUAL", leadCode: parsed.data.leadCode, variantId: parsed.data.variantId });

    return NextResponse.json({ ok: true, mode: "demo", summary });
  }

  try {
    const variant = await prisma.variant.findUnique({ where: { id: parsed.data.variantId } });
    if (!variant) {
      return NextResponse.json({ error: "Variante no encontrada" }, { status: 404 });
    }

    let coupon = null;
    if (parsed.data.couponCode) {
      coupon = await prisma.coupon.findFirst({
        where: {
          code: parsed.data.couponCode.toUpperCase(),
          isActive: true,
        },
      });
    }

    const subtotalCop = parsed.data.quantity * variant.priceCop;
    const discountCop = applyCoupon(
      subtotalCop,
      coupon ? { type: coupon.type as "PERCENT" | "FIXED", value: coupon.value } : null,
    );

    const summary = calculateFinancialSummary({
      quantity: parsed.data.quantity,
      unitPriceCop: variant.priceCop,
      unitCostCop: variant.costCop,
      discountCop,
      shippingCop: parsed.data.shippingCop ?? 0,
    });

    const sale = await prisma.sale.create({
      data: {
        leadCode: parsed.data.leadCode || null,
        customerName: parsed.data.customerName,
        customerPhone: parsed.data.customerPhone,
        city: parsed.data.city,
        paymentType: parsed.data.paymentType,
        status: "CREATED",
        subtotalCop: summary.subtotalCop,
        discountCop,
        shippingCop: parsed.data.shippingCop ?? 0,
        totalCop: summary.totalCop,
        totalCostCop: summary.totalCostCop,
        grossProfitCop: summary.grossProfitCop,
        netProfitCop: summary.netProfitCop,
        notes: parsed.data.notes,
        couponId: coupon?.id,
        items: {
          create: {
            variantId: variant.id,
            quantity: parsed.data.quantity,
            unitPrice: variant.priceCop,
            unitCost: variant.costCop,
          },
        },
      },
    });

    await prisma.variant.update({
      where: { id: variant.id },
      data: {
        stock: Math.max(0, variant.stock - parsed.data.quantity),
      },
    });

    if (coupon) {
      await prisma.coupon.update({
        where: { id: coupon.id },
        data: { uses: { increment: 1 } },
      });
    }

    await trackEvent({ type: "SALE_CREATED_MANUAL", leadCode: parsed.data.leadCode, variantId: variant.id });

    return NextResponse.json({ ok: true, saleId: sale.id });
  } catch {
    return NextResponse.json({ error: "No se pudo registrar la venta" }, { status: 500 });
  }
}
