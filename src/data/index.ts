import { levels } from './academic'
import type { CourseRef, Topic } from './types'

export { levels }
export type { Topic, CourseRef, TopicStatus } from './types'

export const allCourses: CourseRef[] = levels.flatMap(l =>
  l.semesters.flatMap(s => s.courses.map(c => ({ ...c, level: l.number, semester: s.number }))),
)

export const semesterLabel = (level: number, semester: number) => `Level ${level}, Semester ${semester}`

export const findCourse = (id: string) => allCourses.find(c => c.id === id)

export function findTopic(courseId: string, slug: string) {
  const course = findCourse(courseId)
  const index = course ? course.topics.findIndex(t => t.slug === slug) : -1
  if (!course || index < 0) return undefined
  return {
    course,
    topic: course.topics[index],
    prev: course.topics[index - 1] as Topic | undefined,
    next: course.topics[index + 1] as Topic | undefined,
    index,
  }
}

export const topicPath = (courseId: string, slug: string) => `/course/${courseId}/${slug}`

export interface SearchHit {
  kind: 'course' | 'topic'
  title: string
  context: string
  to: string
}

/** Case-insensitive search over course names/codes and topic titles. */
export function searchAcademic(query: string, limit = 8): SearchHit[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const hits: SearchHit[] = []
  for (const c of allCourses) {
    if ((c.name + ' ' + c.code).toLowerCase().includes(q))
      hits.push({ kind: 'course', title: c.name, context: `${c.code} · ${semesterLabel(c.level, c.semester)}`, to: `/course/${c.id}` })
  }
  for (const c of allCourses)
    for (const t of c.topics)
      if ((t.title + ' ' + t.tag + ' ' + t.summary).toLowerCase().includes(q))
        hits.push({ kind: 'topic', title: t.title, context: c.name, to: topicPath(c.id, t.slug) })
  return hits.slice(0, limit)
}
