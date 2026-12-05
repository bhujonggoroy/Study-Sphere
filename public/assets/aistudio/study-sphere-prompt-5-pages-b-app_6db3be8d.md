# Study Sphere: recreate EXACTLY, part 5 of 5

You are a senior front-end engineer recreating a finished project called **Study Sphere** (React 18 + TypeScript strict + Vite 6 + react-router-dom 6 HashRouter + lucide-react + plain CSS + vitest). The work is split into 5 small parts. This message is **only part 5: Pages: Roadmaps, Notes, PDFs, then App, main and tests**.

## Rules
1. Create ONLY the files listed below, at the exact paths, with the exact contents shown. Do not rename, reformat, "improve", add or omit anything.
2. Do not create any other file and do not touch files from other parts. If a file from an earlier part already exists, leave it unchanged.
3. No new dependencies, no new features, no placeholder content, no redesign.
4. Now everything exists. Run `npm test` (expect 9 passing) and `npm run build` (expect zero TypeScript errors). Fix errors without changing the intended design or behaviour, and report exactly what you changed.
5. When done, reply with a short list of the files you created and any problem you hit. Then STOP and wait for part my next instruction. Do not continue on your own.

## FILES

### `src/pages/Roadmaps.tsx`
```tsx
import { useState } from 'react'
import { roadmaps } from '../data/roadmaps'
import { PageHeading } from '../components/Bits'

export function Roadmaps() {
  const [active, setActive] = useState(0)
  const r = roadmaps[active]
  return (
    <div className="page">
      <PageHeading title="Roadmaps" desc="An ordered path from where you are to a goal." />
      <div className="roadmap">
        <div className="roadmap-menu" role="tablist" aria-label="Roadmaps">
          {roadmaps.map((x, i) => (
            <button key={x.title} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
              <b>{x.title}</b><small>{x.level}</small>
            </button>
          ))}
        </div>
        <div className="roadmap-body" role="tabpanel">
          <h2>{r.title}</h2>
          <p className="muted">{r.level} · {r.duration}</p>
          <ol>{r.steps.map(s => <li key={s}>{s}</li>)}</ol>
        </div>
      </div>
      <p className="note">These are plain step lists for now. Stages, prerequisites, resources and progress tracking come in Phase 5.</p>
    </div>
  )
}
```

### `src/pages/Notes.tsx`
```tsx
import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { useLocalStorage } from '../lib/storage'
import { Empty, PageHeading } from '../components/Bits'

interface Note { id: number; title: string; body: string }

// Storage key kept from the original starter so existing saved notes still load.
export function Notes() {
  const [notes, setNotes, failed] = useLocalStorage<Note[]>('vlh-notes', [])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [editing, setEditing] = useState<number | null>(null)

  const save = () => {
    if (!title.trim() && !body.trim()) return
    const t = title.trim() || 'Untitled note'
    setNotes(editing === null ? [...notes, { id: Date.now(), title: t, body }] : notes.map(n => (n.id === editing ? { ...n, title: t, body } : n)))
    setTitle(''); setBody(''); setEditing(null)
  }
  const edit = (n: Note) => { setEditing(n.id); setTitle(n.title); setBody(n.body); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const remove = (n: Note) => { if (window.confirm(`Delete “${n.title}”?`)) setNotes(notes.filter(x => x.id !== n.id)) }

  return (
    <div className="page">
      <PageHeading title="My Notes" desc="Your own explanations and formulas, saved in this browser." />
      {failed && <p className="alert" role="alert">Your browser blocked saving. Notes will be lost when you close this tab.</p>}
      <div className="notes">
        <section className="editor">
          <h2>{editing === null ? 'New note' : 'Edit note'}</h2>
          <input aria-label="Note title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Title, e.g. Central Limit Theorem" />
          <textarea aria-label="Note body" value={body} onChange={e => setBody(e.target.value)} placeholder="Write explanations, formulas or reminders" />
          <div className="row">
            <button className="btn primary" onClick={save}>{editing === null ? 'Save note' : 'Update note'}</button>
            {editing !== null && <button className="btn" onClick={() => { setEditing(null); setTitle(''); setBody('') }}>Cancel</button>}
          </div>
        </section>
        <section>
          <h2>Saved notes ({notes.length})</h2>
          {notes.length === 0 ? <Empty title="No notes yet">Write one on the left. It is stored only in this browser.</Empty> : notes.map(n => (
            <article className="note-card" key={n.id}>
              <div><b>{n.title}</b><p>{n.body.slice(0, 160)}{n.body.length > 160 ? '…' : ''}</p></div>
              <div className="tools">
                <button aria-label={`Edit ${n.title}`} onClick={() => edit(n)}><Pencil size={15} /></button>
                <button aria-label={`Delete ${n.title}`} onClick={() => remove(n)}><Trash2 size={15} /></button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  )
}
```

### `src/pages/Pdfs.tsx`
```tsx
import { useState } from 'react'
import { ExternalLink, Trash2 } from 'lucide-react'
import { pdfs } from '../data/pdfs'
import { useLocalStorage } from '../lib/storage'
import { Empty, PageHeading } from '../components/Bits'

interface Link { title: string; url: string }

/** Accept only http(s) URLs so a pasted `javascript:` link can never be opened. */
export const isSafeUrl = (value: string) => {
  try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false }
}

export function Pdfs() {
  const [links, setLinks, failed] = useLocalStorage<Link[]>('vlh-pdfs', [])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const add = () => {
    if (!title.trim() || !url.trim()) return setError('Enter both a title and a link.')
    if (!isSafeUrl(url.trim())) return setError('That does not look like a web link. Paste the full Google Drive share URL.')
    setLinks([...links, { title: title.trim(), url: url.trim() }])
    setTitle(''); setUrl(''); setError('')
  }
  const all: (Link & { author?: string; own?: number })[] = [...pdfs, ...links.map((l, i) => ({ ...l, own: i }))]

  return (
    <div className="page">
      <PageHeading title="PDF Library" desc="Keep links to books and lecture notes stored in Google Drive." />
      {failed && <p className="alert" role="alert">Your browser blocked saving. Links will be lost when you close this tab.</p>}
      <section className="pdf-add">
        <h2>Add a Google Drive PDF</h2>
        <div className="row">
          <input aria-label="PDF title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
          <input aria-label="Google Drive share link" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://drive.google.com/…" />
          <button className="btn primary" onClick={add}>Add PDF</button>
        </div>
        {error && <p className="alert" role="alert">{error}</p>}
        <small>In Drive, set sharing to “Anyone with the link: Viewer” so others can open it.</small>
      </section>
      {all.length === 0 ? <Empty title="No PDFs yet">Paste a Drive share link above.</Empty> : (
        <ul className="pdf-list">
          {all.map((p, i) => (
            <li key={`${p.url}-${i}`}>
              <div><b>{p.title}</b><small>{p.author ?? 'Google Drive document'}</small></div>
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">Open <ExternalLink size={14} /></a>
              {p.own !== undefined && <button className="icon" aria-label={`Remove ${p.title}`} onClick={() => setLinks(links.filter((_, j) => j !== p.own))}><Trash2 size={15} /></button>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

### `src/App.tsx`
```tsx
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Library } from './pages/Library'
import { CoursePage } from './pages/CoursePage'
import { TopicPage } from './pages/TopicPage'
import { Roadmaps } from './pages/Roadmaps'
import { Notes } from './pages/Notes'
import { Pdfs } from './pages/Pdfs'
import { About } from './pages/About'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="library" element={<Library />} />
        <Route path="course/:courseId" element={<CoursePage />} />
        <Route path="course/:courseId/:topicSlug" element={<TopicPage />} />
        <Route path="roadmaps" element={<Roadmaps />} />
        <Route path="notes" element={<Notes />} />
        <Route path="pdfs" element={<Pdfs />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
```

### `src/main.tsx`
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

// HashRouter keeps deep links working on GitHub Pages without server rewrites.
// The single-file preview build (VITE_PREVIEW) uses MemoryRouter because it is shown inside an iframe.
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : HashRouter

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
)
```

### `src/__tests__/data.test.ts`
```ts
import { describe, expect, it } from 'vitest'
import { allCourses, findCourse, findTopic, searchAcademic } from '../data'
import { erf, normalCdf, normalPdf, withinK } from '../lib/normal'
import { isSafeUrl } from '../pages/Pdfs'

describe('academic data', () => {
  it('has unique course ids', () => {
    const ids = allCourses.map(c => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('has unique topic slugs within each course', () => {
    for (const c of allCourses) expect(new Set(c.topics.map(t => t.slug)).size).toBe(c.topics.length)
  })
  it('resolves hierarchy position', () => {
    expect(findCourse('stt-251')).toMatchObject({ level: 2, semester: 1 })
  })
  it('finds topics with prev/next neighbours', () => {
    const f = findTopic('stt-101', 'central-tendency')!
    expect(f.prev?.slug).toBe('frequency-distribution')
    expect(f.next?.slug).toBe('dispersion')
    expect(findTopic('stt-101', 'nope')).toBeUndefined()
  })
  it('searches courses and topics', () => {
    expect(searchAcademic('eigen')[0].to).toBe('/course/stt-163/eigenvalues-and-eigenvectors')
    expect(searchAcademic('linear')[0].kind).toBe('course')
    expect(searchAcademic('   ')).toEqual([])
    expect(searchAcademic('zzzz')).toEqual([])
  })
})

describe('normal distribution maths', () => {
  it('pdf peak equals 1/sqrt(2π) for the standard normal', () => {
    expect(normalPdf(0, 0, 1)).toBeCloseTo(0.3989423, 6)
  })
  it('erf and cdf match known values', () => {
    expect(erf(1)).toBeCloseTo(0.8427008, 6)
    expect(normalCdf(0)).toBeCloseTo(0.5, 7)
    expect(normalCdf(1.96)).toBeCloseTo(0.9750021, 5)
  })
  it('gives the 68–95–99.7 rule', () => {
    expect(withinK(1)).toBeCloseTo(0.6826895, 5)
    expect(withinK(2)).toBeCloseTo(0.9544997, 5)
    expect(withinK(3)).toBeCloseTo(0.9973002, 5)
  })
})

describe('PDF link safety', () => {
  it('accepts web links and rejects script/garbage', () => {
    expect(isSafeUrl('https://drive.google.com/file/d/abc/view')).toBe(true)
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeUrl('not a url')).toBe(false)
  })
})
```

## Final checklist (verify after the build passes)
- Routes (HashRouter): `/`, `/library`, `/course/:courseId`, `/course/:courseId/:topicSlug`, `/roadmaps`, `/notes`, `/pdfs`, `/about`, and `*` shows "We can't find that page".
- Header search: dropdown for courses and topics, arrow keys, Enter, Escape; navigates with the router.
- Hero slider changes the curve and the sigma label; text still says 68.27%.
- Topic page: breadcrumbs, previous/next links, outline-only notice.
- Notes: create, edit, delete with confirm, persist after reload, survive corrupted localStorage.
- PDF Library: add link, reject `javascript:` links, open in new tab, remove own links.
- Mobile menu opens and closes; no horizontal scroll at 375px.
- Keep `base: '/Study-Sphere/'` and `HashRouter`. Then STOP.
