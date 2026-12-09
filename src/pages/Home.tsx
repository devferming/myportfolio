import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Services from '../components/Services'
import Featured from '../components/Featured'
import MoreWork from '../components/MoreWork'
import Process from '../components/Process'
import Stack from '../components/Stack'
import About from '../components/About'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import '../styles/home.css'

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Ticker />
      <Services />
      <Featured />
      <MoreWork />
      <Process />
      <Stack />
      <About />
      <Testimonials />
      <Contact />
    </main>
  )
}
