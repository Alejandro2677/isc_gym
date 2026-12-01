import { servicios } from '../data/gym'

export default function Servicios() {
  return (
    <section id="entrena" className="container-isc py-24">
      <h2 className="h-display mb-12 text-5xl md:text-[64px]">
        Entrena a <span className="text-neon">tu manera</span>
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {servicios.map((s, i) => (
          <article key={s.titulo} className="card transition hover:border-neon/50">
            <div className="font-mono text-sm text-neon">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="h-display mt-3.5 mb-3 text-[32px]">{s.titulo}</h3>
            <p className="leading-relaxed text-muted">{s.texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
