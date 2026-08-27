export type FinancialInput = {
  quantity: number;
  unitPriceCop: number;
  unitCostCop: number;
  discountCop?: number;
  shippingCop?: number;
};

export type FinancialSummary = {
  subtotalCop: number;
  totalCostCop: number;
  grossProfitCop: number;
  netProfitCop: number;
  totalCop: number;
};

export function calculateFinancialSummary(input: FinancialInput): FinancialSummary {
  const discountCop = input.discountCop ?? 0;
  const shippingCop = input.shippingCop ?? 0;

  const subtotalCop = input.quantity * input.unitPriceCop;
  const totalCostCop = input.quantity * input.unitCostCop;
  const totalCop = Math.max(0, subtotalCop - discountCop + shippingCop);
  const grossProfitCop = subtotalCop - totalCostCop;
  const netProfitCop = totalCop - totalCostCop;

  return {
    subtotalCop,
    totalCostCop,
    grossProfitCop,
    netProfitCop,
    totalCop,
  };
}

export function applyCoupon(
  subtotalCop: number,
  coupon: { type: "PERCENT" | "FIXED"; value: number } | null,
): number {
  if (!coupon) return 0;

  if (coupon.type === "FIXED") {
    return Math.min(subtotalCop, coupon.value);
  }

  return Math.floor((subtotalCop * coupon.value) / 100);
}
