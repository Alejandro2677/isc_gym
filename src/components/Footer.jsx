import { gym } from '../data/gym'

export default function Footer() {
  return (
    <footer id="contacto" className="border-t border-line">
      <div className="container-isc grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.4fr]">
        <div>
          <p className="font-display text-[44px] leading-tight">{gym.nombre}</p>
          <p className="mt-2 text-dim">Tu gimnasio en Puerto Lumbreras.</p>
        </div>
        <div>
          <p className="mb-2.5 font-mono text-xs tracking-wider text-neon">DIRECCIÓN</p>
          <address className="leading-relaxed not-italic">
            {gym.direccion.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <a href={gym.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-neon hover:text-neon-soft">Cómo llegar →</a>
        </div>
        <div>
          <p className="mb-2.5 font-mono text-xs tracking-wider text-neon">SÍGUENOS</p>
          <ul className="space-y-2">
            <li><a href={gym.instagram} target="_blank" rel="noopener noreferrer" className="text-neon hover:text-neon-soft">Instagram · {gym.instagramUser}</a></li>
            <li><a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="text-neon hover:text-neon-soft">WhatsApp</a></li>
          </ul>
        </div>
        <iframe
          title="Ubicación de ISC GYM en Google Maps"
          src={gym.mapsEmbed}
          className="h-[200px] w-full rounded-2xl border border-line grayscale invert-[.9] hue-rotate-180"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="border-t border-line py-6 text-center text-sm text-dim">
        © {new Date().getFullYear()} {gym.nombre} · Puerto Lumbreras
      </div>
    </footer>
  )
}
