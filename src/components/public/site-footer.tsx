export function SiteFooter() {
  return (
    <footer className="mt-16 bg-[#191313] text-[#F1E9DD]">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-serif text-2xl">VERSE</p>
          <p className="mt-2 text-sm text-[#C8AD83]">La esencia de tu presencia.</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wide text-[#C8AD83]">Cobertura</p>
          <p className="mt-2 text-sm">Envios nacionales y contraentrega en Colombia.</p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-wide text-[#C8AD83]">Pedidos</p>
          <p className="mt-2 text-sm">Todos los pedidos se gestionan por WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
