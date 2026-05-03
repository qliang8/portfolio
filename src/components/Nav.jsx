import { useState, useEffect } from 'react'
import { personal } from '../data.js'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
      const sections = document.querySelectorAll('section[id]')
      const scrollY = window.scrollY + 100
      sections.forEach(s => {
        if (scrollY >= s.offsetTop && scrollY < s.offsetTop + s.offsetHeight) {
          setActiveSection(s.id)
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function closeMenu() { setMenuOpen(false) }

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <a href="#home" className="nav-brand">
        <svg className="nav-brand-icon" width="26" height="26" viewBox="0 0 26 26" fill="none">
          <rect x="1" y="1" width="16" height="16" rx="3.5" stroke="var(--accent)" strokeWidth="1.5"/>
          <rect x="9" y="9" width="16" height="16" rx="3.5" fill="var(--accent)"/>
        </svg>
        {personal.name}
      </a>

      <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
        {[
          { id: 'home',       label: 'About'      },
          { id: 'skills',     label: 'Skills'     },
          { id: 'projects',   label: 'Projects'   },
          { id: 'experience', label: 'Experience' },
          { id: 'contact',    label: 'Contact'    },
        ].map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={closeMenu}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div
        className={`nav-toggle${menuOpen ? ' open' : ''}`}
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(o => !o)}
      >
        <span/><span/><span/>
      </div>
    </nav>
  )
}
