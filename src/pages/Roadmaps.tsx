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
