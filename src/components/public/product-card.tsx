import Link from "next/link";
import Image from "next/image";
import { formatCop } from "@/lib/format";
import type { CatalogProduct } from "@/lib/data";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const firstVariant = product.variants[0];
  const inStock = product.variants.some((variant) => variant.stock > 0);

  return (
    <article className="group rounded-3xl border border-[#C8AD83]/45 bg-[#F6EFE5] p-4 transition hover:-translate-y-0.5 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2A1118] via-[#35151F] to-[#191313] p-6 text-[#F1E9DD]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C8AD83]">{product.brand}</p>
          <h3 className="mt-3 font-serif text-2xl leading-tight">{product.name}</h3>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-[#C8AD83] px-2 py-1 text-[11px] uppercase tracking-wide text-[#35151F]">
              {tag}
            </span>
          ))}
          <span
            className={`rounded-full px-2 py-1 text-[11px] uppercase tracking-wide ${
              inStock ? "bg-[#35151F] text-[#F1E9DD]" : "bg-[#191313] text-[#C8AD83]"
            }`}
          >
            {inStock ? "Disponible" : "Agotado"}
          </span>
        </div>
        <p className="mt-3 text-sm text-[#191313]/80">{product.description.slice(0, 110)}...</p>
        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#191313]/60">Desde</p>
            <p className="text-xl font-semibold text-[#35151F]">{formatCop(firstVariant?.priceCop ?? 0)}</p>
          </div>
          <Link
            href={`/product/${product.slug}`}
            className="rounded-full bg-[#35151F] px-4 py-2 text-sm font-semibold text-[#F1E9DD] transition hover:opacity-90"
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
