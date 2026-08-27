"use client";

import { useMemo, useState } from "react";
import { buildWhatsAppUrl, createLeadCode } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  productId: string;
  productName: string;
  variantId: string;
  variantName: string;
  priceCop: number;
  className?: string;
};

export function WhatsAppButton(props: WhatsAppButtonProps) {
  const [loading, setLoading] = useState(false);

  const leadCode = useMemo(() => createLeadCode(props.productId), [props.productId]);

  async function handleClick() {
    setLoading(true);

    try {
      await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "WHATSAPP_CLICK",
          productId: props.productId,
          variantId: props.variantId,
          leadCode,
          path: window.location.pathname,
        }),
      });
    } catch {
      // If tracking fails, we still continue to WhatsApp so conversion flow is not blocked.
    }

    const url = buildWhatsAppUrl({
      productName: props.productName,
      variantName: props.variantName,
      priceCop: props.priceCop,
      leadCode,
    });

    window.location.href = url;
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={props.className ?? "rounded-full bg-[#35151F] px-5 py-3 text-sm font-semibold text-[#F1E9DD] transition hover:opacity-90 disabled:opacity-60"}
    >
      {loading ? "Conectando..." : "Pedir por WhatsApp"}
    </button>
  );
}
