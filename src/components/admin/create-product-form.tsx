"use client";

import { FormEvent, useState } from "react";

const initialVariant = {
  name: "100ml",
  sizeMl: 100,
  sku: "",
  stock: 0,
  costCop: 0,
  priceCop: 0,
};

export function CreateProductForm() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const payload = {
      name: String(formData.get("name") ?? ""),
      slug: String(formData.get("slug") ?? ""),
      brand: String(formData.get("brand") ?? ""),
      description: String(formData.get("description") ?? ""),
      gender: String(formData.get("gender") ?? ""),
      variants: [
        {
          name: String(formData.get("variantName") ?? initialVariant.name),
          sizeMl: Number(formData.get("sizeMl") ?? initialVariant.sizeMl),
          sku: String(formData.get("sku") ?? ""),
          stock: Number(formData.get("stock") ?? 0),
          costCop: Number(formData.get("costCop") ?? 0),
          priceCop: Number(formData.get("priceCop") ?? 0),
        },
      ],
    };

    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(response.ok ? "Producto creado" : "No se pudo crear");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-[#C8AD83]/50 bg-white p-5">
      <h2 className="font-serif text-2xl text-[#35151F]">Nuevo producto</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input name="name" placeholder="Nombre" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="slug" placeholder="slug-producto" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="brand" placeholder="Marca" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="gender" placeholder="Mujer, Hombre, Unisex" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
      </div>
      <textarea name="description" placeholder="Descripcion" required className="mt-3 min-h-24 w-full rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />

      <p className="mt-4 text-sm font-semibold text-[#191313]">Variante inicial</p>
      <div className="mt-2 grid gap-3 md:grid-cols-3">
        <input name="variantName" placeholder="100ml" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" defaultValue={initialVariant.name} />
        <input name="sizeMl" type="number" placeholder="100" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" defaultValue={initialVariant.sizeMl} />
        <input name="sku" placeholder="SKU-001" required className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" />
        <input name="stock" type="number" placeholder="Stock" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" defaultValue={0} />
        <input name="costCop" type="number" placeholder="Costo proveedor" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" defaultValue={0} />
        <input name="priceCop" type="number" placeholder="Precio venta" className="rounded-xl border border-[#C8AD83] px-3 py-2 text-sm" defaultValue={0} />
      </div>

      <button className="mt-4 rounded-xl bg-[#35151F] px-4 py-2 text-sm font-semibold text-[#F1E9DD]">Guardar producto</button>
      {status ? <p className="mt-2 text-sm text-[#35151F]">{status}</p> : null}
    </form>
  );
}
