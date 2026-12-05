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
