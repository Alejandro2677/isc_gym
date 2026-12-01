import { gym } from '../data/gym'

export default function CtaFinal() {
  return (
    <section className="container-isc pb-24">
      <div className="rounded-[28px] border border-line bg-panel px-8 py-16 text-center">
        <h2 className="h-display text-[clamp(56px,9vw,128px)] leading-[0.9]">Tú.</h2>
        <p className="mt-5 mb-8 text-xl text-[#C9CCC6]">El primer paso es venir. Del resto nos encargamos nosotros.</p>
        <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-neon text-lg">Reserva tu primera visita</a>
      </div>
    </section>
  )
}
