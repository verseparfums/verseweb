import { ProductCard } from "@/components/public/product-card";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { TrackView } from "@/components/public/track-view";
import { getCatalogProducts } from "@/lib/data";

export const metadata = {
  title: "Catalogo | VERSÉ",
  description: "Perfumeria original premium. Explora el catalogo VERSÉ y pide por WhatsApp.",
};

export default async function CatalogPage() {
  const products = await getCatalogProducts();

  return (
    <div className="bg-[#F1E9DD]">
      <TrackView type="PAGE_VIEW" />
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Catalogo oficial</p>
        <h1 className="mt-3 font-serif text-5xl text-[#191313]">Fragancias disponibles</h1>
        <p className="mt-3 max-w-2xl text-[#191313]/75">
          Selecciona tu aroma ideal y te atendemos por WhatsApp. No hay checkout web: toda compra se confirma contigo en chat.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
