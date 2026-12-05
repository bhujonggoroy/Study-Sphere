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
      <Breadcrumbs trail={[{ label: 'Academic Library', to: `/library?level=${course.level}` }, { label: semesterLabel(course.level, course.semester), to: `/library?level=${course.level}` }, { label: course.code }]} />
      <PageHeading title={course.name} desc={`${course.code} · ${semesterLabel(course.level, course.semester)} · ${course.credit} credits · ${course.topics.length} topics`} />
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
