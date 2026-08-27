import Link from "next/link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalog", label: "Catalogo" },
  { href: "/#novedades", label: "Novedades" },
  { href: "/#confianza", label: "Confianza" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#C8AD83]/40 bg-[#F1E9DD]/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="font-serif text-2xl tracking-wide text-[#191313]">
          VERSE
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-[#191313] transition hover:text-[#35151F]">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/catalog"
          className="rounded-full border border-[#35151F] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#35151F] transition hover:bg-[#35151F] hover:text-[#F1E9DD]"
        >
          Ver perfumes
        </Link>
      </div>
    </header>
  );
}
