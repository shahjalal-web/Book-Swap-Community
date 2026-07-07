import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { useApp } from '../context/AppContext'
import './AppShell.css'

export function AppShell({ children }) {
  const { currentUser, logout } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setMenuOpen(false)
  }, [currentUser])

  function handleSignOut() {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  const publicLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/books', label: 'Browse' },
    { to: '/community', label: 'Community' },
  ]
  const signedInLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/requests', label: 'Requests' },
    { to: '/profile', label: 'Profile' },
  ]

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="app-header">
        <div className="container app-header__inner">
          <Logo />

          <nav className="app-nav app-nav--desktop" aria-label="Primary">
            <ul>
              {[...publicLinks, ...(currentUser ? signedInLinks : [])].map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="app-header__auth app-header__auth--desktop">
            {currentUser ? (
              <>
                <span className="app-header__user">Hi, {currentUser.name.split(' ')[0]}</span>
                <button type="button" className="btn btn--secondary" onClick={handleSignOut}>
                  Sign out
                </button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn--secondary">
                Sign in
              </NavLink>
            )}
          </div>

          <button
            type="button"
            className="app-header__menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" className="app-nav app-nav--mobile" aria-label="Mobile">
            <ul>
              {[...publicLinks, ...(currentUser ? signedInLinks : [])].map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                {currentUser ? (
                  <button type="button" className="btn btn--secondary btn--block" onClick={handleSignOut}>
                    Sign out
                  </button>
                ) : (
                  <NavLink to="/login" className="btn btn--secondary btn--block" onClick={() => setMenuOpen(false)}>
                    Sign in
                  </NavLink>
                )}
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="main-content">
        {children}
      </main>

      <footer className="app-footer">
        <div className="container app-footer__inner">
          <p>Share a shelf. Start a story.</p>
          <p className="app-footer__meta">BookSwap prototype by ChapterBridge Technologies — local demo data only.</p>
        </div>
      </footer>
    </>
  )
}
