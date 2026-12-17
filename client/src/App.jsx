import { useEffect, useState } from 'react'
import Loader from './components/Loader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Cursor from './components/Cursor.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Stats from './sections/Stats.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Achievements from './sections/Achievements.jsx'
import Education from './sections/Education.jsx'
import Profiles from './sections/Profiles.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'
import useScrollReveal from './useScrollReveal.js'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1900)
    return () => clearTimeout(t)
  }, [])

  useScrollReveal(!loading)

  return (
    <>
      <Loader hidden={!loading} />
      <ScrollProgress />
      <Cursor />
      <ThemeToggle />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats ready={!loading} />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Education />
        <Profiles />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
