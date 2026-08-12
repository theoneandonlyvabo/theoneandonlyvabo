import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoStrip from './components/LogoStrip'
import About from './components/About'
import PhotoGrid from './components/PhotoGrid'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div className="blobs" aria-hidden>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>
      <Navbar />
      <Hero />
      <LogoStrip />
      <About />
      <PhotoGrid />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  )
}
