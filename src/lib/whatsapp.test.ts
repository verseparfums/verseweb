import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, createLeadCode } from "./whatsapp";

describe("whatsapp", () => {
  it("creates lead code in expected prefix format", () => {
    const code = createLeadCode("demo-seed");
    expect(code.startsWith("VS-")).toBe(true);
    expect(code.length).toBeGreaterThan(8);
  });

  it("builds whatsapp url with encoded lead", () => {
    const url = buildWhatsAppUrl({
      productName: "Azzaro The Most Wanted",
      variantName: "100ml",
      priceCop: 480000,
      leadCode: "VS-TEST1234",
    });

    expect(url).toContain("wa.me");
    expect(url).toContain(encodeURIComponent("LEAD: VS-TEST1234"));
  });
});
