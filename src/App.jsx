import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Servicios from './components/Servicios'
import Clases from './components/Clases'
import Horario from './components/Horario'
import Tarifas from './components/Tarifas'
import CtaFinal from './components/CtaFinal'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Servicios />
        <Clases />
        <Horario />
        <Tarifas />
        <CtaFinal />
      </main>
      <Footer />
    </>
  )
}
