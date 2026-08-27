import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/env";
import { createCouponSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createCouponSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Payload invalido", issues: parsed.error.issues }, { status: 400 });
  }

  if (!isDatabaseConfigured) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  try {
    const coupon = await prisma.coupon.create({
      data: {
        code: parsed.data.code.toUpperCase(),
        type: parsed.data.type,
        value: parsed.data.value,
        maxUses: parsed.data.maxUses,
        startsAt: parsed.data.startsAt ? new Date(parsed.data.startsAt) : null,
        endsAt: parsed.data.endsAt ? new Date(parsed.data.endsAt) : null,
      },
    });

    return NextResponse.json({ ok: true, couponId: coupon.id });
  } catch {
    return NextResponse.json({ error: "No se pudo crear cupon" }, { status: 500 });
  }
}
