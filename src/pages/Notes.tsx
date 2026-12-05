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
