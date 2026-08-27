import { describe, expect, it } from "vitest";
import { applyCoupon, calculateFinancialSummary } from "./finance";

describe("finance", () => {
  it("calculates gross and net profit correctly", () => {
    const summary = calculateFinancialSummary({
      quantity: 2,
      unitPriceCop: 200000,
      unitCostCop: 120000,
      discountCop: 20000,
      shippingCop: 15000,
    });

    expect(summary.subtotalCop).toBe(400000);
    expect(summary.totalCostCop).toBe(240000);
    expect(summary.grossProfitCop).toBe(160000);
    expect(summary.totalCop).toBe(395000);
    expect(summary.netProfitCop).toBe(155000);
  });

  it("applies percentage coupon", () => {
    const discount = applyCoupon(500000, { type: "PERCENT", value: 10 });
    expect(discount).toBe(50000);
  });

  it("caps fixed coupon to subtotal", () => {
    const discount = applyCoupon(80000, { type: "FIXED", value: 100000 });
    expect(discount).toBe(80000);
  });
});
