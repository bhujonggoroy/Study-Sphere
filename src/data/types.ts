/** Level → Semester → Course → Topic. Add content by editing data files only. */
export type TopicStatus = 'outline' | 'draft' | 'ready'

export interface Topic {
  slug: string // unique within its course
  title: string
  summary: string
  tag: string
  status: TopicStatus
}

export interface Course {
  id: string // globally unique, used in URLs, e.g. "stt-101"
  code: string
  name: string
  credit: number
  kind: 'Theory' | 'Lab' | 'Report'
  topics: Topic[]
}

export interface Semester {
  number: number
  credit: number
  courses: Course[]
}

export interface Level {
  number: number
  semesters: Semester[]
}

/** A course with its position in the hierarchy resolved. */
export interface CourseRef extends Course {
  level: number
  semester: number
}
