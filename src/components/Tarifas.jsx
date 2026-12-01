import { gym, tarifas } from '../data/gym'

export default function Tarifas() {
  const visibles = tarifas.filter((t) => t.activa !== false)
  return (
    <section id="tarifas" className="container-isc pb-24">
      <h2 className="h-display mb-3 text-5xl md:text-[64px]">Tarifas</h2>
      <p className="mb-10 text-lg text-muted">Sin matrícula · Sin permanencia</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibles.map((t) =>
          t.destacada ? (
            <div key={t.nombre} className="flex flex-col rounded-[20px] bg-neon p-8 text-forest">
              {t.etiqueta && <p className="mb-2 font-mono text-xs tracking-wider uppercase">{t.etiqueta}</p>}
              <h3 className="h-display mb-2 text-[28px]">{t.nombre}</h3>
              <p className="font-display text-[56px] leading-tight">
                {t.precio}<span className="font-sans text-base">{t.sufijo}</span>
              </p>
              <p className="mt-3 mb-6 flex-1 leading-relaxed">{t.texto}</p>
              <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-forest py-3.5 text-center font-bold text-neon transition hover:bg-black">
                {t.cta}
              </a>
            </div>
          ) : (
            <div key={t.nombre} className="card flex flex-col">
              <h3 className="h-display mb-2 text-[28px]">{t.nombre}</h3>
              <p className="font-display text-[56px] leading-tight">
                {t.precio}{t.sufijo && <span className="font-sans text-base text-dim">{t.sufijo}</span>}
              </p>
              <p className="mt-3 mb-6 flex-1 leading-relaxed text-muted">{t.texto}</p>
              <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost py-3.5!">{t.cta}</a>
            </div>
          ),
        )}
      </div>
    </section>
  )
}
