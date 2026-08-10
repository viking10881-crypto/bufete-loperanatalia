export default function Footer() {
  return (
    <footer className="bg-ink text-paper/60 border-t border-paper/10">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6 text-sm">
        <div>
          <p className="font-display text-paper text-base mb-1">Natalia López</p>
          <p>Abogada · Tarjeta profesional 123.456 C.S.J.</p>
        </div>
        <div className="flex flex-col gap-1">
          <span>Medellín, Colombia</span>
          <span>contacto@natalialopez.legal</span>
          <span>+57 300 000 0000</span>
          <span className="text-xs text-paper/40 mt-2">Sitio demostrativo · 2026</span>
        </div>
      </div>
    </footer>
  )
}
