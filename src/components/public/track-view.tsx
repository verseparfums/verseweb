"use client";

import { useEffect } from "react";

type TrackViewProps = {
  type: "PAGE_VIEW" | "PRODUCT_VIEW";
  productId?: string;
};

export function TrackView({ type, productId }: TrackViewProps) {
  useEffect(() => {
    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        productId,
        path: window.location.pathname,
      }),
    });
  }, [type, productId]);

  return null;
}
