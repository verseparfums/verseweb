import { CreateSaleForm } from "@/components/admin/create-sale-form";
import { InvoiceGenerator } from "@/components/admin/invoice-generator";
import { getCatalogProducts } from "@/lib/data";

export default async function AdminSalesPage() {
  const products = await getCatalogProducts();

  const variants = products.flatMap((product) =>
    product.variants.map((variant) => ({
      id: variant.id,
      label: `${product.name} - ${variant.name}`,
    })),
  );

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Ventas</p>
      <h1 className="mt-2 font-serif text-4xl text-[#191313]">Registro de ventas manuales</h1>
      <p className="mt-2 text-sm text-[#191313]/75">
        Registra ventas cerradas por WhatsApp, aplica cupones y mantien control de utilidad real.
      </p>

      <div className="mt-6">
        <CreateSaleForm variants={variants} />
      </div>

      <div className="mt-6">
        <InvoiceGenerator />
      </div>
    </div>
  );
}
