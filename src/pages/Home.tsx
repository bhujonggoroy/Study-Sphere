import { NavLink } from 'react-router-dom'
import { allCourses, levels } from '../data'
import { readJson } from '../lib/storage'
import { NormalDemo } from '../components/NormalDemo'

export function Home() {
  const notes = readJson<unknown[]>('vlh-notes', []).length
  const topics = allCourses.reduce((n, c) => n + c.topics.length, 0)
  return (
    <div className="page">
      <section className="hero">
        <div>
          <h1>See the idea before you memorize the formula.</h1>
          <p className="lead">Study Sphere is a visual library for statistics and mathematics. Move a slider, watch the curve change, then read why.</p>
          <div className="actions">
            <NavLink className="btn primary" to="/library">Open the library</NavLink>
            <NavLink className="btn" to="/roadmaps">See roadmaps</NavLink>
          </div>
        </div>
        <NormalDemo />
      </section>

      <section className="block">
        <h2>Continue studying</h2>
        <div className="paths">
          <NavLink to="/library"><b>Academic Library</b><span>{levels.length} levels, {allCourses.length} courses, {topics} topics</span></NavLink>
          <NavLink to="/roadmaps"><b>Roadmaps</b><span>Ordered paths toward a goal</span></NavLink>
          <NavLink to="/notes"><b>My Notes</b><span>{notes} saved in this browser</span></NavLink>
          <NavLink to="/pdfs"><b>PDF Library</b><span>Google Drive links by course</span></NavLink>
        </div>
      </section>
    </div>
  )
}
