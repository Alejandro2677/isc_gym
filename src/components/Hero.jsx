import Placeholder from './Placeholder'
import { gym, stats } from '../data/gym'

export default function Hero() {
  return (
    <section id="inicio" className="container-isc grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <p className="eyebrow mb-5">Puerto Lumbreras · Murcia</p>
        <h1 className="h-display text-[64px] leading-[0.92] sm:text-[88px] xl:text-[112px]">
          {gym.lema}
          <br />
          <span className="text-neon">{gym.lemaDestacado}</span>
        </h1>
        <p className="mt-7 mb-9 max-w-[520px] text-lg leading-relaxed text-[#C9CCC6] md:text-[19px]">{gym.descripcion}</p>
        <div className="flex flex-wrap gap-3.5">
          <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-neon text-[17px]">Empieza hoy</a>
          <a href="#clases" className="btn-ghost text-[17px]">Ver clases</a>
        </div>
        <dl className="mt-11 flex flex-wrap gap-9">
          {stats.map((s) => (
            <div key={s.texto}>
              <dt className="sr-only">{s.texto}</dt>
              <dd className="font-display text-[40px] leading-tight">{s.valor}</dd>
              <dd className="text-[13px] text-dim">{s.texto}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Cambia por: <Placeholder src={`${import.meta.env.BASE_URL}img/hero.jpg`} alt="Entrenador en la sala de ISC GYM" … /> */}
      <Placeholder label="FOTO: entrenador en sala · logo ISC al fondo" className="h-[420px] rounded-3xl md:h-[560px]">
        <div className="h-display absolute bottom-6 left-6 rounded-[10px] bg-neon px-4.5 py-2.5 text-[28px] text-forest">Sin excusas.</div>
      </Placeholder>
    </section>
  )
}
