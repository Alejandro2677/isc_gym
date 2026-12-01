import { disciplinas } from '../data/gym'

export default function Marquee() {
  const items = [...disciplinas, ...disciplinas]
  return (
    <div className="overflow-hidden bg-neon py-4 text-forest" aria-label={disciplinas.join(', ')}>
      <div className="animate-marquee flex w-max gap-9 whitespace-nowrap" aria-hidden="true">
        {[0, 1].map((k) => (
          <div key={k} className="flex gap-9">
            {items.map((d, i) => (
              <span key={`${k}-${i}`} className="h-display flex items-center gap-9 text-[30px] tracking-wide">
                {d}<span>✕</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
