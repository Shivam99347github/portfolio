import { useEffect, useState } from 'react'

const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']
const mobileLinks = ['About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#hero" className="nav-logo">SK</a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta">Hire Me</a>
        <button className="hamburger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div className={`mobile-nav ${open ? 'open' : ''}`}>
        {mobileLinks.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
        ))}
      </div>
    </>
  )
}
