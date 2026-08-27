import Link from "next/link";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Productos" },
  { href: "/admin/sales", label: "Ventas" },
  { href: "/admin/coupons", label: "Cupones" },
  { href: "/admin/analytics", label: "Estadisticas" },
];

export function AdminNav() {
  return (
    <aside className="w-full rounded-2xl border border-[#C8AD83]/40 bg-[#F6EFE5] p-4 md:w-64">
      <p className="font-serif text-2xl text-[#35151F]">VERSÉ Admin</p>
      <p className="mb-4 text-xs uppercase tracking-[0.18em] text-[#191313]/60">Owner panel</p>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="rounded-xl px-3 py-2 text-sm text-[#191313] transition hover:bg-[#35151F] hover:text-[#F1E9DD]">
            {link.label}
          </Link>
        ))}
      </nav>
      <form action="/api/auth/logout" method="post" className="mt-6">
        <button className="w-full rounded-xl bg-[#191313] px-3 py-2 text-sm font-medium text-[#F1E9DD] transition hover:opacity-90">
          Cerrar sesion
        </button>
      </form>
    </aside>
  );
}
