import { CreateProductForm } from "@/components/admin/create-product-form";
import { getCatalogProducts } from "@/lib/data";

export default async function AdminProductsPage() {
  const products = await getCatalogProducts();

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Catalogo</p>
      <h1 className="mt-2 font-serif text-4xl text-[#191313]">Productos y variantes</h1>

      <div className="mt-6">
        <CreateProductForm />
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#C8AD83]/40 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5EADC] text-[#191313]">
            <tr>
              <th className="px-3 py-2">Producto</th>
              <th className="px-3 py-2">Marca</th>
              <th className="px-3 py-2">Variantes</th>
              <th className="px-3 py-2">Tags</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-[#C8AD83]/30">
                <td className="px-3 py-2">{product.name}</td>
                <td className="px-3 py-2">{product.brand}</td>
                <td className="px-3 py-2">{product.variants.map((v) => `${v.name} (${v.stock})`).join(", ")}</td>
                <td className="px-3 py-2">{product.tags.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
