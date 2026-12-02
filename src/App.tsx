import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/hero/Hero'
import { Nav } from './components/Nav'
import { OpenSource } from './components/OpenSource'
import { Research } from './components/research/Research'
import { Teaching } from './components/Teaching'
import { Work } from './components/Work'

// The whole site is one page. Each section is its own component, and the
// text for each lives in src/data so content edits don't touch layout code.
export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <OpenSource />
        <Research />
        <Teaching />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
