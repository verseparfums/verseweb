import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/env";
import { createProductSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createProductSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Payload invalido", issues: parsed.error.issues }, { status: 400 });
  }

  if (!isDatabaseConfigured) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  try {
    const product = await prisma.product.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        brand: parsed.data.brand,
        description: parsed.data.description,
        gender: parsed.data.gender,
        status: "ACTIVE",
        variants: {
          create: parsed.data.variants,
        },
      },
    });

    return NextResponse.json({ ok: true, productId: product.id });
  } catch {
    return NextResponse.json({ error: "No se pudo crear producto" }, { status: 500 });
  }
}
