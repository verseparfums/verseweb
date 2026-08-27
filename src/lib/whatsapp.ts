import { env } from "@/lib/env";

type WhatsAppPayload = {
  productName: string;
  variantName: string;
  priceCop: number;
  leadCode: string;
};

export function createLeadCode(seed?: string): string {
  const base = Math.random().toString(36).slice(2, 8).toUpperCase();
  const suffix = (seed ?? Date.now().toString()).slice(-4).toUpperCase();
  return `VS-${base}${suffix}`;
}

export function buildWhatsAppUrl(payload: WhatsAppPayload): string {
  const message = [
    "Hola VERSÉ, quiero pedir este perfume:",
    `Producto: ${payload.productName}`,
    `Variante: ${payload.variantName}`,
    `Precio: ${new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(payload.priceCop)}`,
    `LEAD: ${payload.leadCode}`,
  ].join("\n");

  const separator = env.WHATSAPP_LINK.includes("?") ? "&" : "?";
  return `${env.WHATSAPP_LINK}${separator}text=${encodeURIComponent(message)}`;
}
