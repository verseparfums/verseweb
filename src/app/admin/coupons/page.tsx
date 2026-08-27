import { CreateCouponForm } from "@/components/admin/create-coupon-form";
import { getCoupons } from "@/lib/data";

export default async function AdminCouponsPage() {
  const coupons = await getCoupons();

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Promociones</p>
      <h1 className="mt-2 font-serif text-4xl text-[#191313]">Cupones y descuentos</h1>

      <div className="mt-6">
        <CreateCouponForm />
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {coupons.map((coupon) => (
          <article key={coupon.id} className="rounded-2xl border border-[#C8AD83]/50 bg-white p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#35151F]">{coupon.code}</p>
            <p className="mt-2 text-sm text-[#191313]">Tipo: {coupon.type}</p>
            <p className="text-sm text-[#191313]">Valor: {coupon.value}</p>
            <p className="text-sm text-[#191313]">Usos: {coupon.uses}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
