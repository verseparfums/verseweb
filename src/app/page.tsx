import Link from "next/link";
import { ProductCard } from "@/components/public/product-card";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { getCatalogProducts } from "@/lib/data";

export default async function Home() {
  const products = await getCatalogProducts();
  const featured = products.slice(0, 3);

  return (
    <div className="bg-[#F1E9DD]">
      <SiteHeader />

      <section className="bg-[#35151F] px-4 py-20 text-[#F1E9DD] md:px-6">
        <div className="mx-auto grid w-full max-w-6xl items-end gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#C8AD83]">VERSÉ</p>
            <h1 className="mt-4 max-w-xl font-serif text-6xl leading-[0.98]">La esencia de tu presencia.</h1>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#F1E9DD]/85">
              Perfumeria original premium. Descubre fragancias seleccionadas con curaduria editorial y solicitalas por WhatsApp en minutos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalog" className="rounded-full bg-[#F1E9DD] px-5 py-3 text-sm font-semibold text-[#35151F] transition hover:opacity-90">
                Explorar catalogo
              </Link>
              <a
                href="https://wa.me/message/AH4G43DIN7KCM1"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#C8AD83] px-5 py-3 text-sm font-semibold text-[#F1E9DD] transition hover:bg-[#C8AD83] hover:text-[#191313]"
              >
                Hablar por WhatsApp
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-[#C8AD83]/35 bg-black/20 p-8 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8AD83]">Experiencia</p>
            <p className="mt-4 text-sm leading-relaxed text-[#F1E9DD]/85">
              Venta asistida personalizada, envios nacionales y opciones de contraentrega en Colombia.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-[#F1E9DD]">
              <li>Perfumes 100% originales</li>
              <li>Asesoria por WhatsApp</li>
              <li>Promociones y descuentos de temporada</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="novedades" className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Novedades</p>
            <h2 className="mt-2 font-serif text-4xl text-[#191313]">Seleccion curada</h2>
          </div>
          <Link href="/catalog" className="text-sm font-semibold text-[#35151F] underline underline-offset-4">
            Ver todo
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section id="confianza" className="bg-[#191313] px-4 py-14 text-[#F1E9DD] md:px-6">
        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-3">
          <article className="rounded-2xl border border-[#C8AD83]/45 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8AD83]">Originalidad</p>
            <p className="mt-3 text-sm text-[#F1E9DD]/85">Trabajamos exclusivamente con fragancias originales y respaldo de proveedor.</p>
          </article>
          <article className="rounded-2xl border border-[#C8AD83]/45 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8AD83]">Venta asistida</p>
            <p className="mt-3 text-sm text-[#F1E9DD]/85">Te asesoramos por WhatsApp para elegir aroma, presentacion y metodo de envio.</p>
          </article>
          <article className="rounded-2xl border border-[#C8AD83]/45 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8AD83]">Cobertura</p>
            <p className="mt-3 text-sm text-[#F1E9DD]/85">Envios nacionales y contraentrega disponible en Colombia segun ciudad.</p>
          </article>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
