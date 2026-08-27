type SampleCoupon = {
  id: string;
  code: string;
  type: "PERCENT" | "FIXED";
  value: number;
  isActive: boolean;
  uses: number;
  maxUses: number;
};

export const sampleProducts = [
  {
    id: "prod-azzaro-most-wanted",
    name: "Azzaro The Most Wanted",
    slug: "azzaro-the-most-wanted",
    brand: "Azzaro",
    description:
      "Una fragancia intensa y elegante con salida especiada, corazón ambarado y fondo amaderado, diseñada para presencia nocturna premium.",
    gender: "Hombre",
    status: "ACTIVE",
    tags: ["Nuevo", "Exclusivo"],
    variants: [
      {
        id: "var-azzaro-50",
        name: "50ml",
        sizeMl: 50,
        stock: 8,
        costCop: 290000,
        priceCop: 370000,
      },
      {
        id: "var-azzaro-100",
        name: "100ml",
        sizeMl: 100,
        stock: 4,
        costCop: 390000,
        priceCop: 480000,
      },
    ],
  },
  {
    id: "prod-lattafa-khamrah",
    name: "Lattafa Khamrah",
    slug: "lattafa-khamrah",
    brand: "Lattafa",
    description:
      "Perfume envolvente, cálido y dulce con notas orientales. Ideal para climas frescos y ocasiones especiales.",
    gender: "Unisex",
    status: "ACTIVE",
    tags: ["Top Ventas"],
    variants: [
      {
        id: "var-khamrah-100",
        name: "100ml",
        sizeMl: 100,
        stock: 11,
        costCop: 180000,
        priceCop: 255000,
      },
    ],
  },
  {
    id: "prod-yara-candy",
    name: "Lattafa Yara Candy",
    slug: "lattafa-yara-candy",
    brand: "Lattafa",
    description:
      "Aroma femenino dulce y moderno con excelente rendimiento para uso diario.",
    gender: "Mujer",
    status: "ACTIVE",
    tags: ["Nuevo"],
    variants: [
      {
        id: "var-yara-100",
        name: "100ml",
        sizeMl: 100,
        stock: 0,
        costCop: 140000,
        priceCop: 198000,
      },
    ],
  },
];

export const sampleCoupons: SampleCoupon[] = [
  {
    id: "coupon-1",
    code: "DESCUENTO10",
    type: "PERCENT",
    value: 10,
    isActive: true,
    uses: 3,
    maxUses: 100,
  },
  {
    id: "coupon-2",
    code: "AMIGOS50K",
    type: "FIXED",
    value: 50000,
    isActive: true,
    uses: 1,
    maxUses: 20,
  },
];
