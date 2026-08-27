import { notFound } from "next/navigation";
import Image from "next/image";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { TrackView } from "@/components/public/track-view";
import { WhatsAppButton } from "@/components/public/whatsapp-button";
import { formatCop } from "@/lib/format";
import { getProductBySlug } from "@/lib/data";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const inStock = product.variants.some((variant) => variant.stock > 0);
  const featuredVariant = product.variants.find((variant) => variant.stock > 0) ?? product.variants[0];

  return (
    <div className="bg-[#F1E9DD]">
      <TrackView type="PRODUCT_VIEW" productId={product.id} />
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-[#32141D] via-[#35151F] to-[#191313] p-8 text-[#F1E9DD]">
          {product.imageUrl ? (
            <div className="relative mb-6 h-72 overflow-hidden rounded-2xl border border-[#C8AD83]/30">
              <Image src={product.imageUrl} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ) : null}
          <p className="text-xs uppercase tracking-[0.2em] text-[#C8AD83]">{product.brand}</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05]">{product.name}</h1>
          <p className="mt-5 text-sm leading-relaxed text-[#F1E9DD]/85">{product.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-[#C8AD83] px-2 py-1 text-xs text-[#C8AD83]">
                {tag}
              </span>
            ))}
            <span className="rounded-full bg-[#F1E9DD] px-2 py-1 text-xs text-[#35151F]">{inStock ? "Disponible" : "Agotado"}</span>
          </div>
        </section>

        <section>
          <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Presentaciones</p>
          <div className="mt-4 space-y-3">
            {product.variants.map((variant) => (
              <div key={variant.id} className="rounded-2xl border border-[#C8AD83]/40 bg-[#F7F0E7] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#191313]">{variant.name}</p>
                    <p className="text-sm text-[#191313]/70">Stock: {variant.stock}</p>
                  </div>
                  <p className="text-lg font-semibold text-[#35151F]">{formatCop(variant.priceCop)}</p>
                </div>
              </div>
            ))}
          </div>

          {featuredVariant ? (
            <div className="mt-6">
              <WhatsAppButton
                productId={product.id}
                productName={product.name}
                variantId={featuredVariant.id}
                variantName={featuredVariant.name}
                priceCop={featuredVariant.priceCop}
              />
            </div>
          ) : null}

          <p className="mt-4 text-xs text-[#191313]/70">
            Pedidos por WhatsApp con envio nacional y opciones de contraentrega.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
