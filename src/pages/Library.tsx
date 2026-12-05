import { NavLink } from 'react-router-dom'
import { levels } from '../data'
import { PageHeading } from '../components/Bits'

export function Library() {
  return (
    <div className="page">
      <PageHeading title="Academic Library" desc="Choose a level and semester, open a course, then pick a topic." />
      {levels.map(level => (
        <section className="level" key={level.number} aria-labelledby={`l${level.number}`}>
          <h2 id={`l${level.number}`}>Level {level.number}</h2>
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
                        <small>{c.topics.length} topics</small>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="note">Courses and topics are starter content. Check them against your syllabus before relying on them.</p>
    </div>
  )
}
