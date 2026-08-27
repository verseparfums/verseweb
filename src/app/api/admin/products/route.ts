import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/env";
import { uploadProductImage } from "@/lib/storage";
import { createProductSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const formData = await request.formData();
  const payload = {
    name: String(formData.get("name") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    brand: String(formData.get("brand") ?? ""),
    description: String(formData.get("description") ?? ""),
    gender: String(formData.get("gender") ?? ""),
    variants: [
      {
        name: String(formData.get("variantName") ?? "100ml"),
        sizeMl: Number(formData.get("sizeMl") ?? 100),
        sku: String(formData.get("sku") ?? ""),
        stock: Number(formData.get("stock") ?? 0),
        costCop: Number(formData.get("costCop") ?? 0),
        priceCop: Number(formData.get("priceCop") ?? 0),
      },
    ],
  };
  const parsed = createProductSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Payload invalido", issues: parsed.error.issues }, { status: 400 });
  }

  const fileField = formData.get("image");
  const imageFile = fileField instanceof File && fileField.size > 0 ? fileField : null;

  let uploadedImageUrl: string | null = null;
  if (imageFile) {
    try {
      uploadedImageUrl = await uploadProductImage(imageFile);
    } catch (error) {
      const message = error instanceof Error ? error.message : "No se pudo subir imagen";
      return NextResponse.json({ error: message }, { status: 400 });
    }
  }

  if (!isDatabaseConfigured) {
    return NextResponse.json({ ok: true, mode: "demo", imageUrl: uploadedImageUrl });
  }

  try {
    const product = await prisma.product.create({
      data: {
        name: parsed.data.name,
        slug: parsed.data.slug,
        brand: parsed.data.brand,
        imageUrl: uploadedImageUrl,
        description: parsed.data.description,
        gender: parsed.data.gender,
        status: "ACTIVE",
        variants: {
          create: parsed.data.variants,
        },
      },
    });

    return NextResponse.json({ ok: true, productId: product.id, imageUrl: product.imageUrl });
  } catch {
    return NextResponse.json({ error: "No se pudo crear producto" }, { status: 500 });
  }
}
