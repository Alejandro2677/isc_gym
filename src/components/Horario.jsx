import { horario, sauna } from '../data/gym'

export default function Horario() {
  return (
    <section id="horario" className="container-isc grid gap-5 py-24 lg:grid-cols-2">
      <div className="rounded-3xl border border-line bg-panel p-8 md:p-10">
        <h2 className="h-display mb-7 text-5xl">Horario</h2>
        <dl>
          {horario.map((h) => (
            <div key={h.dias} className="flex flex-wrap items-baseline justify-between gap-4 border-t border-[#232723] py-4.5">
              <dt className="text-muted">{h.dias}</dt>
              <dd className={`font-display text-[28px] ${h.destacado ? 'text-neon' : ''}`}>{h.horas}</dd>
            </div>
          ))}
        </dl>
      </div>

      {sauna.visible && (
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#1D5A36] bg-forest p-8 md:p-10">
          <p className="eyebrow">{sauna.estado}</p>
          <div>
            <p className="text-[22px] leading-snug font-bold uppercase">Baja el ruido.<br />Sube el calor.</p>
            <p className="h-display mt-2 text-[88px] leading-[0.9] text-heat md:text-[120px]">Sauna</p>
          </div>
          <p className="leading-relaxed text-muted">Recuperación después de entrenar, muy pronto en ISC.</p>
        </div>
      )}
    </section>
  )
}
