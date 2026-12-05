import { NavLink, useSearchParams } from 'react-router-dom'
import { levels } from '../data'
import { PageHeading } from '../components/Bits'

export function Library() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = Number(searchParams.get('level'))
  const level = levels.find(l => l.number === requested) ?? levels.find(l => l.number === 1) ?? levels[0]

  function onLevelChange(value: string) {
    const next = new URLSearchParams(searchParams)
    next.set('level', value)
    setSearchParams(next, { replace: true })
  }

  return (
    <div className="page">
      <PageHeading title="Academic Library" desc="Choose a level and semester, open a course, then pick a topic." />
      {level && (
        <section className="level" aria-labelledby={`l${level.number}`}>
          <h2 id={`l${level.number}`}>
            <select aria-label="Level" value={level.number} onChange={e => onLevelChange(e.target.value)}>
              {levels.map(l => (
                <option key={l.number} value={l.number}>Level {l.number}</option>
              ))}
            </select>
          </h2>
          <div className="semesters">
            {level.semesters.map(sem => (
              <div className="semester" key={sem.number}>
                <h3>Semester {sem.number}</h3>
                {sem.courses.length === 0 && <p className="muted">No courses added yet.</p>}
                <ul>
                  {sem.courses.map(c => (
                    <li key={c.id}>
                      <NavLink to={`/course/${c.id}`}>
                        <span className="code">{c.code}</span>
                        <b>{c.name}</b>
                        <small>{c.topics.length} topics · {c.credit} credits{c.kind !== 'Theory' ? ` · ${c.kind}` : ''}</small>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      <p className="note">Courses and topics are starter content. Check them against your syllabus before relying on them.</p>
    </div>
  )
}
