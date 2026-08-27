import { getAdminSummary, getAnalyticsSnapshot } from "@/lib/data";
import { formatCop } from "@/lib/format";

export default async function AdminDashboardPage() {
  const [summary, analytics] = await Promise.all([getAdminSummary(), getAnalyticsSnapshot()]);

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Dashboard</p>
      <h1 className="mt-2 font-serif text-4xl text-[#191313]">Control total de VERSÉ</h1>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/70">Productos</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{summary.totalProducts}</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/70">Clicks WhatsApp</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{analytics.whatsappClicks}</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/70">Utilidad neta</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{formatCop(analytics.netProfit)}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm text-[#191313]">Variantes en stock critico: {summary.lowStock}</p>
          <p className="text-sm text-[#191313]">Variantes agotadas: {summary.outOfStock}</p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm text-[#191313]">Ventas registradas: {analytics.salesCount}</p>
          <p className="text-sm text-[#191313]">Conversion web a venta: {analytics.conversionRate.toFixed(2)}%</p>
          <p className="text-sm text-[#191313]">Ticket promedio: {formatCop(analytics.avgTicket)}</p>
        </div>
      </div>
    </div>
  );
}
