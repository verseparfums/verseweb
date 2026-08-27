"use client";

import { FormEvent, useState } from "react";

export function CreateCouponForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      code: String(formData.get("code") ?? ""),
      type: String(formData.get("type") ?? "PERCENT"),
      value: Number(formData.get("value") ?? 0),
      maxUses: Number(formData.get("maxUses") ?? 0) || undefined,
      startsAt: String(formData.get("startsAt") ?? "") || undefined,
      endsAt: String(formData.get("endsAt") ?? "") || undefined,
    };

    const response = await fetch("/api/admin/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(response.ok ? "Cupon creado" : "Error creando cupon");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-[#C8AD83]/50 bg-white p-5">
      <h2 className="font-serif text-2xl text-[#35151F]">Nuevo cupon</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input name="code" required placeholder="DESCUENTO10" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <select name="type" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm">
          <option value="PERCENT">Porcentaje</option>
          <option value="FIXED">Valor fijo</option>
        </select>
        <input name="value" type="number" required placeholder="10 o 50000" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="maxUses" type="number" placeholder="Usos maximos" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="startsAt" type="datetime-local" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="endsAt" type="datetime-local" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
      </div>
      <button className="mt-4 rounded-xl bg-[#35151F] px-4 py-2 text-sm font-semibold text-[#F1E9DD]">Guardar cupon</button>
      {status ? <p className="mt-2 text-sm text-[#35151F]">{status}</p> : null}
    </form>
  );
}
