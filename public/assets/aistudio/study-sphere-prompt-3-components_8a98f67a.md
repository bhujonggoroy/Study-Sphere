# Study Sphere: recreate EXACTLY, part 3 of 5

You are a senior front-end engineer recreating a finished project called **Study Sphere** (React 18 + TypeScript strict + Vite 6 + react-router-dom 6 HashRouter + lucide-react + plain CSS + vitest). The work is split into 5 small parts. This message is **only part 3: Shared components**.

## Rules
1. Create ONLY the files listed below, at the exact paths, with the exact contents shown. Do not rename, reformat, "improve", add or omit anything.
2. Do not create any other file and do not touch files from other parts. If a file from an earlier part already exists, leave it unchanged.
3. No new dependencies, no new features, no placeholder content, no redesign.
4. Nothing to run yet (pages and App do not exist yet).
5. When done, reply with a short list of the files you created and any problem you hit. Then STOP and wait for part 4. Do not continue on your own.

## FILES

### `src/components/Bits.tsx`
```tsx
import { NavLink } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export function PageHeading({ title, desc }: { title: string; desc?: string }) {
  return <div className="page-heading"><h1>{title}</h1>{desc && <p>{desc}</p>}</div>
}

export function Breadcrumbs({ trail }: { trail: { label: string; to?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {trail.map((c, i) => (
        <span key={c.label}>
          {i > 0 && <ChevronRight size={13} aria-hidden />}
          {c.to ? <NavLink to={c.to}>{c.label}</NavLink> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return <div className="empty"><b>{title}</b>{children && <p>{children}</p>}</div>
}

export const STATUS_LABEL = { outline: 'Outline only', draft: 'Draft', ready: 'Ready' } as const
```

### `src/components/SearchBox.tsx`
```tsx
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { searchAcademic } from '../data'

export function SearchBox() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const location = useLocation()
  const box = useRef<HTMLDivElement>(null)
  const hits = searchAcademic(query)

  useEffect(() => { setOpen(false); setQuery('') }, [location.pathname])
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const go = (to: string) => { navigate(to); setOpen(false); setQuery('') }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, hits.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter' && hits[active]) go(hits[active].to)
    else if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div className="search" ref={box}>
      <label className="search-field">
        <Search size={16} aria-hidden />
        <input
          type="search" role="combobox" aria-expanded={open && query.trim() !== ''} aria-controls="search-results"
          aria-label="Search courses and topics" placeholder="Search topics"
          value={query}
          onChange={e => { setQuery(e.target.value); setActive(0); setOpen(true) }}
          onFocus={() => setOpen(true)} onKeyDown={onKey}
        />
      </label>
      {open && query.trim() !== '' && (
        <ul className="search-results" id="search-results" role="listbox">
          {hits.length === 0 && <li className="search-empty">No course or topic matches “{query}”.</li>}
          {hits.map((h, i) => (
            <li key={h.to} role="option" aria-selected={i === active}>
              <button className={i === active ? 'on' : ''} onMouseEnter={() => setActive(i)} onClick={() => go(h.to)}>
                <b>{h.title}</b><small>{h.kind === 'course' ? 'Course' : 'Topic'} · {h.context}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

### `src/components/Layout.tsx`
```tsx
import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { SearchBox } from './SearchBox'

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
        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      {open && (
        <nav className="mobile-nav" aria-label="Main">
          {navItems.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
      )}
      <main id="main"><Outlet /></main>
      <footer className="footer"><span>Study Sphere</span><span>Static site. Your notes and links stay in this browser.</span></footer>
    </div>
  )
}
```

### `src/components/NormalDemo.tsx`
```tsx
import { useId, useState } from 'react'
import { normalPdf, withinK } from '../lib/normal'

const W = 560, H = 240, PAD = 24, XMAX = 5, YMAX = normalPdf(0, 0, 0.6) * 1.1

/** Live demonstration: changing σ reshapes the curve, but ±1σ always holds the same area. */
export function NormalDemo() {
  const [sigma, setSigma] = useState(1)
  const id = useId()
  const sx = (x: number) => PAD + ((x + XMAX) / (2 * XMAX)) * (W - 2 * PAD)
  const sy = (y: number) => H - PAD - (y / YMAX) * (H - 2 * PAD)
  const pts = (a: number, b: number, n = 120) =>
    Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [sx(x), sy(normalPdf(x, 0, sigma))] as const })
  const line = pts(-XMAX, XMAX).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
  const band = pts(-sigma, sigma, 60)
  const area = `M${sx(-sigma)} ${sy(0)}` + band.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join('') + `L${sx(sigma)} ${sy(0)}Z`

  return (
    <figure className="demo">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Normal curve with mean 0 and standard deviation ${sigma.toFixed(2)}, with the area within one standard deviation shaded`}>
        <line x1={PAD} x2={W - PAD} y1={sy(0)} y2={sy(0)} className="ax" />
        {[-4, -2, 0, 2, 4].map(t => <g key={t}><line x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(0) + 5} className="ax" /><text x={sx(t)} y={sy(0) + 19} textAnchor="middle" className="tick">{t}</text></g>)}
        <path d={area} className="band" />
        <path d={line} className="curve" />
        <line x1={sx(-sigma)} x2={sx(-sigma)} y1={sy(0)} y2={sy(normalPdf(sigma, 0, sigma))} className="guide" />
        <line x1={sx(sigma)} x2={sx(sigma)} y1={sy(0)} y2={sy(normalPdf(sigma, 0, sigma))} className="guide" />
        <text x={sx(0)} y={sy(0) - 8} textAnchor="middle" className="anno">μ ± σ</text>
      </svg>
      <figcaption>
        <label htmlFor={id}>Standard deviation σ = <b>{sigma.toFixed(2)}</b></label>
        <input id={id} type="range" min="0.6" max="2" step="0.05" value={sigma} onChange={e => setSigma(+e.target.value)} />
        <p>The shaded band always holds <b>{(withinK(1) * 100).toFixed(2)}%</b> of the probability. A larger σ only stretches it.</p>
      </figcaption>
    </figure>
  )
}
```
