import { isDatabaseConfigured } from "@/lib/env";
import { prisma } from "@/lib/db";
import { sampleCoupons, sampleProducts } from "@/lib/sample-data";

export type CatalogVariant = {
  id: string;
  name: string;
  sizeMl: number;
  stock: number;
  costCop: number;
  priceCop: number;
};

export type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  imageUrl?: string | null;
  description: string;
  gender: string;
  status: string;
  tags: string[];
  variants: CatalogVariant[];
};

export async function getCatalogProducts(): Promise<CatalogProduct[]> {
  if (!isDatabaseConfigured) {
    return sampleProducts.map((item) => ({
      ...item,
      tags: [...item.tags],
      variants: item.variants.map((variant) => ({ ...variant })),
    }));
  }

  try {
    const products = await prisma.product.findMany({
      where: { status: "ACTIVE" },
      include: {
        variants: true,
        productTags: { include: { tag: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      brand: product.brand,
      imageUrl: product.imageUrl,
      description: product.description,
      gender: product.gender,
      status: product.status,
      tags: product.productTags.map((pt) => pt.tag.name),
      variants: product.variants.map((variant) => ({
        id: variant.id,
        name: variant.name,
        sizeMl: variant.sizeMl,
        stock: variant.stock,
        costCop: variant.costCop,
        priceCop: variant.priceCop,
      })),
    }));
  } catch {
    return sampleProducts.map((item) => ({
      ...item,
      tags: [...item.tags],
      variants: item.variants.map((variant) => ({ ...variant })),
    }));
  }
}

export async function getProductBySlug(slug: string): Promise<CatalogProduct | null> {
  const products = await getCatalogProducts();
  return products.find((item) => item.slug === slug) ?? null;
}

export async function getAdminSummary() {
  const products = await getCatalogProducts();

  const totalVariants = products.reduce((acc, product) => acc + product.variants.length, 0);
  const lowStock = products
    .flatMap((product) => product.variants)
    .filter((variant) => variant.stock > 0 && variant.stock <= 3).length;
  const outOfStock = products
    .flatMap((product) => product.variants)
    .filter((variant) => variant.stock <= 0).length;

  return {
    totalProducts: products.length,
    totalVariants,
    lowStock,
    outOfStock,
  };
}

export async function getCoupons() {
  if (!isDatabaseConfigured) {
    return sampleCoupons;
  }

  try {
    return await prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    return sampleCoupons;
  }
}

export async function getAnalyticsSnapshot() {
  if (!isDatabaseConfigured) {
    return {
      whatsappClicks: 128,
      salesCount: 34,
      conversionRate: 26.56,
      avgTicket: 312000,
      netProfit: 2143000,
      eventsByDay: [
        { day: "Lun", clicks: 14, sales: 3 },
        { day: "Mar", clicks: 19, sales: 5 },
        { day: "Mie", clicks: 21, sales: 4 },
        { day: "Jue", clicks: 16, sales: 4 },
        { day: "Vie", clicks: 25, sales: 8 },
        { day: "Sab", clicks: 20, sales: 6 },
        { day: "Dom", clicks: 13, sales: 4 },
      ],
    };
  }

  try {
    const [whatsappClicks, salesCount] = await Promise.all([
      prisma.event.count({ where: { type: "WHATSAPP_CLICK" } }),
      prisma.sale.count({ where: { status: { not: "CANCELED" } } }),
    ]);

    const conversionRate = whatsappClicks > 0 ? (salesCount / whatsappClicks) * 100 : 0;

    const aggregate = await prisma.sale.aggregate({
      where: { status: { not: "CANCELED" } },
      _avg: { totalCop: true },
      _sum: { netProfitCop: true },
    });

    return {
      whatsappClicks,
      salesCount,
      conversionRate,
      avgTicket: Math.round(aggregate._avg.totalCop ?? 0),
      netProfit: aggregate._sum.netProfitCop ?? 0,
      eventsByDay: [],
    };
  } catch {
    return {
      whatsappClicks: 0,
      salesCount: 0,
      conversionRate: 0,
      avgTicket: 0,
      netProfit: 0,
      eventsByDay: [],
    };
  }
}
