import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import { SearchBox } from './SearchBox'
import { InstallToast } from './InstallToast'
import { useInstallApp } from '../lib/install'

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/library', label: 'Academic Library' },
  { to: '/roadmaps', label: 'Roadmaps' },
  { to: '/notes', label: 'My Notes' },
  { to: '/pdfs', label: 'PDF Library' },
  { to: '/about', label: 'About' },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { installed, toast, openInstallBar, triggerInstall, dismissToast } = useInstallApp()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  const link = ({ isActive }: { isActive: boolean }) => (isActive ? 'nav-link active' : 'nav-link')
  return (
    <div className="shell">
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <NavLink to="/" className="brand"><span className="brand-mark" aria-hidden>σ</span>Study Sphere</NavLink>
        <nav className="desktop-nav" aria-label="Main">
          {navItems.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <SearchBox />
        {!installed && (
          <button type="button" className="btn install-btn" onClick={openInstallBar}>
            <Download size={16} aria-hidden />
            <span>Install app</span>
          </button>
        )}
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      {open && (
        <nav className="mobile-nav" aria-label="Main">
          {navItems.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
          {!installed && (
            <button
              type="button"
              className="nav-link mobile-install"
              onClick={() => {
                setOpen(false)
                openInstallBar()
              }}
            >
              <Download size={16} aria-hidden />
              <span>Install app</span>
            </button>
          )}
        </nav>
      )}
      <main id="main"><Outlet /></main>
      <footer className="footer"><span>Study Sphere</span><span>Static site. Your notes and links stay in this browser.</span></footer>
      <InstallToast toast={toast} onInstall={triggerInstall} onDismiss={dismissToast} />
    </div>
  )
}
