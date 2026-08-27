"use client";

import { useState } from "react";

export function InvoiceGenerator() {
  const [saleId, setSaleId] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function generateInvoice() {
    setStatus(null);

    const response = await fetch("/api/admin/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ saleId }),
    });

    if (!response.ok) {
      setStatus("No se pudo generar el PDF.");
      return;
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `factura-${saleId || "verse"}.pdf`;
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus("Factura generada.");
  }

  return (
    <div className="rounded-2xl border border-[#C8AD83]/50 bg-white p-5">
      <h2 className="font-serif text-2xl text-[#35151F]">Facturacion PDF</h2>
      <p className="mt-2 text-sm text-[#191313]/75">Ingresa el ID de la venta para emitir el comprobante comercial en PDF.</p>
      <div className="mt-4 flex flex-col gap-3 md:flex-row">
        <input
          value={saleId}
          onChange={(event) => setSaleId(event.target.value)}
          placeholder="saleId"
          className="w-full rounded-xl border border-[#C8AD83] px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={generateInvoice}
          className="rounded-xl bg-[#35151F] px-4 py-2 text-sm font-semibold text-[#F1E9DD]"
        >
          Generar PDF
        </button>
      </div>
      {status ? <p className="mt-2 text-sm text-[#35151F]">{status}</p> : null}
    </div>
  );
}
