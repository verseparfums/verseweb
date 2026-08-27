import { getAnalyticsSnapshot } from "@/lib/data";
import { formatCop } from "@/lib/format";

export default async function AdminAnalyticsPage() {
  const analytics = await getAnalyticsSnapshot();

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-[#35151F]">Estadisticas</p>
      <h1 className="mt-2 font-serif text-4xl text-[#191313]">Embudo y conversion</h1>
      <p className="mt-2 text-sm text-[#191313]/75">
        Medicion de todo el flujo: visita, clic en WhatsApp, venta y utilidad.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/60">Clicks a WhatsApp</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{analytics.whatsappClicks}</p>
        </article>
        <article className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/60">Ventas</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{analytics.salesCount}</p>
        </article>
        <article className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/60">Conversion</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{analytics.conversionRate.toFixed(2)}%</p>
        </article>
        <article className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase text-[#191313]/60">Ticket promedio</p>
          <p className="mt-2 text-3xl font-semibold text-[#35151F]">{formatCop(analytics.avgTicket)}</p>
        </article>
      </div>

      <div className="mt-5 rounded-2xl bg-white p-4">
        <p className="text-sm text-[#191313]">Utilidad neta total: {formatCop(analytics.netProfit)}</p>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#C8AD83]/40 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F5EADC]">
            <tr>
              <th className="px-3 py-2">Dia</th>
              <th className="px-3 py-2">Clicks</th>
              <th className="px-3 py-2">Ventas</th>
            </tr>
          </thead>
          <tbody>
            {analytics.eventsByDay.map((row) => (
              <tr key={row.day} className="border-t border-[#C8AD83]/30">
                <td className="px-3 py-2">{row.day}</td>
                <td className="px-3 py-2">{row.clicks}</td>
                <td className="px-3 py-2">{row.sales}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
