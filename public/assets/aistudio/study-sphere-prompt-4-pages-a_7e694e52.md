# Study Sphere: recreate EXACTLY, part 4 of 5

You are a senior front-end engineer recreating a finished project called **Study Sphere** (React 18 + TypeScript strict + Vite 6 + react-router-dom 6 HashRouter + lucide-react + plain CSS + vitest). The work is split into 5 small parts. This message is **only part 4: Pages: Home, Library, Course, Topic, About, NotFound**.

## Rules
1. Create ONLY the files listed below, at the exact paths, with the exact contents shown. Do not rename, reformat, "improve", add or omit anything.
2. Do not create any other file and do not touch files from other parts. If a file from an earlier part already exists, leave it unchanged.
3. No new dependencies, no new features, no placeholder content, no redesign.
4. Nothing to run yet (App and the remaining pages do not exist yet).
5. When done, reply with a short list of the files you created and any problem you hit. Then STOP and wait for part 5. Do not continue on your own.

## FILES

### `src/pages/NotFound.tsx`
```tsx
import { NavLink } from 'react-router-dom'
import { Empty } from '../components/Bits'

export function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <div className="page">
      <Empty title={`We can’t find that ${what}.`}>
        The link may be old or mistyped. <NavLink to="/library">Browse the Academic Library</NavLink> or <NavLink to="/">go home</NavLink>.
      </Empty>
    </div>
  )
}
```

### `src/pages/Home.tsx`
```tsx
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
```

### `src/pages/Library.tsx`
```tsx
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
```

### `src/pages/CoursePage.tsx`
```tsx
import { NavLink, useParams } from 'react-router-dom'
import { findCourse, semesterLabel, topicPath } from '../data'
import { Breadcrumbs, PageHeading, STATUS_LABEL } from '../components/Bits'
import { NotFound } from './NotFound'

export function CoursePage() {
  const { courseId = '' } = useParams()
  const course = findCourse(courseId)
  if (!course) return <NotFound what="course" />
  return (
    <div className="page">
      <Breadcrumbs trail={[{ label: 'Academic Library', to: '/library' }, { label: semesterLabel(course.level, course.semester), to: '/library' }, { label: course.code }]} />
      <PageHeading title={course.name} desc={`${course.code} · ${semesterLabel(course.level, course.semester)} · ${course.topics.length} topics`} />
      <ol className="topic-list">
        {course.topics.map(t => (
          <li key={t.slug}>
            <NavLink to={topicPath(course.id, t.slug)}>
              <span className="t-main"><b>{t.title}</b><small>{t.summary}</small></span>
              <span className="t-tag">{t.tag}</span>
              <span className={`status ${t.status}`}>{STATUS_LABEL[t.status]}</span>
            </NavLink>
          </li>
        ))}
      </ol>
    </div>
  )
}
```

### `src/pages/TopicPage.tsx`
```tsx
import { NavLink, useParams } from 'react-router-dom'
import { findTopic, semesterLabel, topicPath } from '../data'
import { Breadcrumbs, STATUS_LABEL } from '../components/Bits'
import { NotFound } from './NotFound'

export function TopicPage() {
  const { courseId = '', topicSlug = '' } = useParams()
  const found = findTopic(courseId, topicSlug)
  if (!found) return <NotFound what="topic" />
  const { course, topic, prev, next } = found
  return (
    <div className="page narrow">
      <Breadcrumbs trail={[
        { label: 'Academic Library', to: '/library' },
        { label: course.name, to: `/course/${course.id}` },
        { label: topic.title },
      ]} />
      <header className="topic-head">
        <p className="meta">{course.code} · {semesterLabel(course.level, course.semester)} · {topic.tag}</p>
        <h1>{topic.title}</h1>
        <p className="lead">{topic.summary}</p>
        <span className={`status ${topic.status}`}>{STATUS_LABEL[topic.status]}</span>
      </header>

      {topic.status === 'outline' && (
        <div className="callout">
          <b>This topic has no learning content yet.</b>
          <p>Explanations, derivations, interactive graphs and practice problems are added in the next phase. Only the title and summary exist today.</p>
        </div>
      )}

      <nav className="pager" aria-label="Topics in this course">
        {prev ? <NavLink to={topicPath(course.id, prev.slug)}><small>Previous</small><b>{prev.title}</b></NavLink> : <span />}
        {next ? <NavLink className="next" to={topicPath(course.id, next.slug)}><small>Next</small><b>{next.title}</b></NavLink> : <span />}
      </nav>
    </div>
  )
}
```

### `src/pages/About.tsx`
```tsx
import { PageHeading } from '../components/Bits'

export function About() {
  return (
    <div className="page narrow">
      <PageHeading title="About Study Sphere" desc="A personal visual knowledge library for university statistics and mathematics, open to classmates." />
      <div className="prose">
        <p>Each topic is meant to be understood by seeing it: adjustable graphs, step-by-step derivations and worked examples, not only paragraphs.</p>
        <h2>How it works</h2>
        <ul>
          <li>It is a static website. There are no accounts, servers or databases.</li>
          <li>Notes and PDF links you add are stored in this browser only. They do not sync between devices, and clearing site data removes them.</li>
          <li>PDFs stay in Google Drive. This site only keeps the links.</li>
        </ul>
        <h2>Status</h2>
        <p>The site is being built in phases. Topics marked “Outline only” have a title and summary but no lesson content yet.</p>
        <p><a href="https://github.com/bhujonggoroy/Study-Sphere" target="_blank" rel="noreferrer">Source code on GitHub</a></p>
      </div>
    </div>
  )
}
```
