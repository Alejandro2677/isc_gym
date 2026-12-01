import { clasesTipos, ticket } from '../data/gym'

function Ticket() {
  return (
    <div className="w-full max-w-[400px] rounded-[18px] bg-cream p-7 font-mono text-[#111]">
      <div className="flex items-center justify-between text-xs tracking-wider">
        <span className="font-display text-[22px] tracking-normal">ISC</span>
        <span>ENTRADA</span>
      </div>
      <div className="mt-4.5 text-xs">ESTE {ticket.dia.toUpperCase()}</div>
      <div className="h-display text-[56px]">{ticket.dia}</div>
      <div className="mt-1.5 mb-4 border-b border-dashed border-[#999] pb-3.5 text-[11px]">PUERTO LUMBRERAS · @ISC.GYM</div>
      {ticket.bloques.map((b, i) => (
        <div key={b.nombre}>
          <div className="text-[11px]">BLOQUE {i + 1}</div>
          <div className="mt-1.5 mb-3.5 rounded-lg border-2 border-[#111] bg-neon px-3.5 py-2.5">
            <div className="h-display text-[30px]">{b.nombre}</div>
            <div className="text-[13px]">{b.hora}</div>
          </div>
        </div>
      ))}
      <div
        className="mt-1 h-[34px]"
        style={{ background: 'repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 5px,#111 5px 6px,transparent 6px 9px)' }}
        aria-hidden="true"
      />
      <div className="h-display mt-3.5 text-center text-2xl">Sin excusas.</div>
    </div>
  )
}

export default function Clases() {
  return (
    <section id="clases" className="border-y border-line bg-panel-2">
      <div className="container-isc grid items-center gap-14 py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow mb-4">Clases dirigidas</p>
          <h2 className="h-display mb-5 text-5xl md:text-[64px]">Dale otro final al lunes.</h2>
          <p className="mb-7 text-lg leading-relaxed text-muted">
            Cada semana publicamos las clases en Instagram. Reserva tu plaza por WhatsApp o desde la app.
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {clasesTipos.map((c) => (
              <li key={c} className="rounded-full border border-neon px-4 py-2 text-sm font-semibold text-neon">{c}</li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center lg:justify-end">
          <Ticket />
        </div>
      </div>
    </section>
  )
}
