import { useEffect, useRef, useState } from 'react'
import './Navigation.css'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeHash, setActiveHash] = useState(
    () => window.location.hash || '#home',
  )
  const menuButtonRef = useRef(null)

  useEffect(() => {
    function updateActiveHash() {
      setActiveHash(window.location.hash || '#home')
    }

    window.addEventListener('hashchange', updateActiveHash)
    return () => window.removeEventListener('hashchange', updateActiveHash)
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="site-nav">
        <div className="site-nav__inner">
          <a
            aria-label="Hilina Guesh, home"
            className="site-nav__brand"
            href="#home"
            onClick={() => setIsMenuOpen(false)}
          >
            HG<span aria-hidden="true">.</span>
          </a>

          <button
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`site-nav__toggle${isMenuOpen ? ' is-open' : ''}`}
            onClick={() => setIsMenuOpen((open) => !open)}
            ref={menuButtonRef}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            aria-label="Primary navigation"
            className={`primary-nav${isMenuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
          >
            <ul className="primary-nav__list">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    aria-current={activeHash === href ? 'location' : undefined}
                    className={`primary-nav__link${label === 'Contact' ? ' primary-nav__link--contact' : ''}`}
                    href={href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navigation
