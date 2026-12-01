import { useState } from 'react'
import Logo from './Logo'
import { gym } from '../data/gym'

const links = [
  { href: '#entrena', label: 'Entrena' },
  { href: '#clases', label: 'Clases' },
  { href: '#horario', label: 'Horario' },
  { href: '#tarifas', label: 'Tarifas' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="container-isc flex items-center justify-between gap-4 py-4">
        <a href="#inicio" aria-label="ISC GYM, ir al inicio">
          <Logo />
        </a>

        <ul className="hidden items-center gap-7 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[#C9CCC6] transition hover:text-neon">{l.label}</a>
            </li>
          ))}
        </ul>

        <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-neon hidden px-5! py-3! text-[15px] md:inline-flex">
          Escríbenos por WhatsApp
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-line md:hidden">
          <ul className="container-isc flex flex-col gap-1 py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium text-bone">{l.label}</a>
              </li>
            ))}
            <li className="pt-2">
              <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-neon w-full">Escríbenos por WhatsApp</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
