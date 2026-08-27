"use client";

import { FormEvent, useState } from "react";

type VariantOption = {
  id: string;
  label: string;
};

export function CreateSaleForm({ variants }: { variants: VariantOption[] }) {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      customerName: String(formData.get("customerName") ?? ""),
      customerPhone: String(formData.get("customerPhone") ?? ""),
      city: String(formData.get("city") ?? ""),
      paymentType: String(formData.get("paymentType") ?? "ADVANCE_PAYMENT"),
      variantId: String(formData.get("variantId") ?? ""),
      quantity: Number(formData.get("quantity") ?? 1),
      couponCode: String(formData.get("couponCode") ?? ""),
      shippingCop: Number(formData.get("shippingCop") ?? 0),
      notes: String(formData.get("notes") ?? ""),
      leadCode: String(formData.get("leadCode") ?? ""),
    };

    const response = await fetch("/api/admin/sales", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(response.ok ? "Venta registrada" : "Error al registrar venta");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-[#C8AD83]/50 bg-white p-5">
      <h2 className="font-serif text-2xl text-[#35151F]">Registrar venta WhatsApp</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input name="customerName" placeholder="Nombre cliente" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="customerPhone" placeholder="Telefono" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="city" placeholder="Ciudad" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="leadCode" placeholder="LEAD opcional" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <select name="paymentType" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm">
          <option value="ADVANCE_PAYMENT">Pago anticipado</option>
          <option value="COD_MEDELLIN">Contraentrega Medellin</option>
          <option value="COD_NATIONAL">Contraentrega nacional</option>
        </select>
        <select name="variantId" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm">
          {variants.map((variant) => (
            <option key={variant.id} value={variant.id}>
              {variant.label}
            </option>
          ))}
        </select>
        <input name="quantity" type="number" defaultValue={1} min={1} className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="couponCode" placeholder="DESCUENTO10" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="shippingCop" type="number" defaultValue={0} className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
      </div>
      <textarea name="notes" placeholder="Notas internas" className="mt-3 min-h-20 w-full rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
      <button className="mt-4 rounded-xl bg-[#35151F] px-4 py-2 text-sm font-semibold text-[#F1E9DD]">Guardar venta</button>
      {status ? <p className="mt-2 text-sm text-[#35151F]">{status}</p> : null}
    </form>
  );
}
