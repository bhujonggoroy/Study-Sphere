import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import { semesterLabel, topicPath, type CourseRef } from '../data'
import { STATUS_LABEL } from './Bits'
import { SearchBox } from './SearchBox'

interface CoursePanelProps {
  course: CourseRef
  topicSlug?: string
  open: boolean
  isMobile: boolean
  searchFocusTick: number
  onClose: () => void
  onNavigate?: () => void
}

export function CoursePanel({
  course,
  topicSlug,
  open,
  isMobile,
  searchFocusTick,
  onClose,
  onNavigate,
}: CoursePanelProps) {
  const activeTopicRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!topicSlug || !open) return
    activeTopicRef.current?.scrollIntoView?.({ block: 'nearest' })
  }, [course.id, topicSlug, open])

  if (!open && !isMobile) return null

  return (
    <aside
      className={`course-panel${open ? ' open' : ''}`}
      aria-label={`${course.name} topics`}
    >
      <div className="course-panel-head">
        <NavLink
          to={`/library?level=${course.level}`}
          className="course-panel-back"
          onClick={onNavigate}
        >
          ← Academic Library
        </NavLink>
        <button
          type="button"
          className="course-panel-close"
          aria-label="Close course panel"
          title="Close course panel"
          onClick={onClose}
        >
          <X size={16} aria-hidden />
        </button>
      </div>

      <div className="course-panel-search">
        <SearchBox focusTick={searchFocusTick} onNavigate={onNavigate} />
      </div>

      <div className="course-panel-scroll">
        <NavLink
          to={`/course/${course.id}`}
          end
          className="course-panel-card"
          onClick={onNavigate}
        >
          <span className="course-panel-code">{course.code}</span>
          <strong className="course-panel-name">{course.name}</strong>
          <small className="course-panel-meta">
            {semesterLabel(course.level, course.semester)} · {course.topics.length} {course.topics.length === 1 ? 'topic' : 'topics'}
          </small>
        </NavLink>

        <div className="course-panel-label">Topics</div>
        <ol className="course-panel-topics">
          {course.topics.map((t, i) => {
            const isCurrent = topicSlug === t.slug
            return (
              <li key={t.slug}>
                <NavLink
                  ref={isCurrent ? activeTopicRef : undefined}
                  to={topicPath(course.id, t.slug)}
                  className={({ isActive }) => (isActive ? 'cp-topic active' : 'cp-topic')}
                  onClick={onNavigate}
                >
                  <span className="cp-num">{i + 1}</span>
                  <span className="cp-title">{t.title}</span>
                  <span
                    className={`cp-dot ${t.status}`}
                    title={STATUS_LABEL[t.status]}
                    aria-label={STATUS_LABEL[t.status]}
                  />
                </NavLink>
              </li>
            )
          })}
        </ol>
      </div>
    </aside>
  )
}
