import { useState } from 'react'
import Container from './Container'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'messages', label: 'Messages' },
  { id: 'profile', label: 'Profile' },
  { id: 'settings', label: 'Settings' },
]

export default function Navbar({ current, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false) // mobile menu toggle

  const go = (id) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-primary/20 bg-page/95 backdrop-blur">
      <Container>
        <nav aria-label="Primary" className="flex flex-wrap items-center justify-between py-2.5 sm:min-h-[82px] sm:py-0">
          <button type="button" onClick={() => go('home')} aria-label="Study Buddy home">
            <img src="/images/ui/compact-logo.png" alt="Study Buddy" className="block h-12 w-[128px] object-contain sm:w-[140px] dark:brightness-125" />
          </button>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink sm:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>

          <ul
            id="primary-menu"
            className={`${menuOpen ? 'flex' : 'hidden'} m-0 w-full list-none flex-col gap-1 p-0 pb-2 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-2.5 sm:pb-0`}
          >
            {links.map((link) => {
              const active = link.id === current
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-[42px] w-full items-center rounded-full px-[18px] text-[0.92rem] font-semibold transition-colors hover:bg-primary hover:text-white ${
                      active ? 'bg-primary text-white' : 'bg-transparent text-ink'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </Container>
    </header>
  )
}
