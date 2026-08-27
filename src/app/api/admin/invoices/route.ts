import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isDatabaseConfigured } from "@/lib/env";
import { generateInvoicePdf } from "@/lib/invoice-pdf";
import { formatDate } from "@/lib/format";

export async function POST(request: Request) {
  const payload = (await request.json()) as { saleId: string };

  if (!payload.saleId) {
    return NextResponse.json({ error: "saleId requerido" }, { status: 400 });
  }

  if (!isDatabaseConfigured) {
    return NextResponse.json({ ok: true, mode: "demo", invoiceNumber: "VRS-000001" });
  }

  try {
    const sale = await prisma.sale.findUnique({
      where: { id: payload.saleId },
      include: {
        items: {
          include: {
            variant: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });

    if (!sale) {
      return NextResponse.json({ error: "Venta no encontrada" }, { status: 404 });
    }

    const existingInvoice = await prisma.invoice.findUnique({ where: { saleId: sale.id } });
    const invoiceNumber = existingInvoice?.number ?? `VRS-${String(Date.now()).slice(-6)}`;

    const pdfBuffer = await generateInvoicePdf({
      invoiceNumber,
      issuedAt: formatDate(new Date()),
      customerName: sale.customerName,
      customerPhone: sale.customerPhone,
      subtotal: sale.subtotalCop,
      discount: sale.discountCop,
      shipping: sale.shippingCop,
      total: sale.totalCop,
      lines: sale.items.map((item) => ({
        description: `${item.variant.product.name} ${item.variant.name}`,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        total: item.quantity * item.unitPrice,
      })),
    });

    if (!existingInvoice) {
      await prisma.invoice.create({
        data: {
          saleId: sale.id,
          number: invoiceNumber,
        },
      });
    }

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=${invoiceNumber}.pdf`,
      },
    });
  } catch {
    return NextResponse.json({ error: "No se pudo generar PDF" }, { status: 500 });
  }
}
