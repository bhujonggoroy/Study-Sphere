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
