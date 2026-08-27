import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/catalog", "/product/"],
        disallow: ["/admin", "/api/admin"],
      },
    ],
    sitemap: "https://verseparfums.com/sitemap.xml",
  };
}
