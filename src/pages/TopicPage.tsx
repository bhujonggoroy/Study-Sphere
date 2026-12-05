import { useParams } from 'react-router-dom'
import { findTopic, semesterLabel } from '../data'
import { Breadcrumbs, STATUS_LABEL } from '../components/Bits'
import { NotFound } from './NotFound'

export function TopicPage() {
  const { courseId = '', topicSlug = '' } = useParams()
  const found = findTopic(courseId, topicSlug)
  if (!found) return <NotFound what="topic" />
  const { course, topic } = found
  return (
    <div className="page narrow">
      <Breadcrumbs trail={[
        { label: 'Academic Library', to: `/library?level=${course.level}` },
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
    </div>
  )
}
