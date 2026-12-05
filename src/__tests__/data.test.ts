import { describe, expect, it } from 'vitest'
import { allCourses, levels, searchAcademic } from '../data'

describe('academic data', () => {
  it('has exactly 4 levels, each with exactly 2 semesters', () => {
    expect(levels.map(l => l.number)).toEqual([1, 2, 3, 4])
    for (const level of levels) {
      expect(level.semesters.map(s => s.number)).toEqual([1, 2])
    }
  })

  it('has exactly 61 courses and 249 topics in total', () => {
    expect(allCourses).toHaveLength(61)
    const totalTopics = allCourses.reduce((sum, c) => sum + c.topics.length, 0)
    expect(totalTopics).toBe(249)
  })

  it('has unique course ids with no hyphens', () => {
    const ids = allCourses.map(c => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const c of allCourses) {
      expect(c.id).not.toContain('-')
    }
  })

  it('has unique topic slugs within each course', () => {
    for (const c of allCourses) {
      expect(new Set(c.topics.map(t => t.slug)).size).toBe(c.topics.length)
    }
  })

  it('gives every topic a non-empty title, summary and tag, and status outline', () => {
    for (const c of allCourses) {
      for (const t of c.topics) {
        expect(t.title.trim().length).toBeGreaterThan(0)
        expect(t.summary.trim().length).toBeGreaterThan(0)
        expect(t.tag.trim().length).toBeGreaterThan(0)
        expect(t.status).toBe('outline')
      }
    }
  })

  it('matches expected semester credits and total credit of 152', () => {
    const expectedCredits: Record<string, number> = {
      'L1S1': 17.5,
      'L1S2': 20,
      'L2S1': 17,
      'L2S2': 18.5,
      'L3S1': 18,
      'L3S2': 20,
      'L4S1': 20,
      'L4S2': 21,
    }

    let totalCredit = 0
    for (const level of levels) {
      for (const sem of level.semesters) {
        const key = `L${level.number}S${sem.number}`
        const courseCreditSum = sem.courses.reduce((sum, c) => sum + c.credit, 0)
        expect(courseCreditSum).toBe(sem.credit)
        expect(sem.credit).toBe(expectedCredits[key])
        totalCredit += sem.credit
      }
    }
    expect(totalCredit).toBe(152)
  })

  it('matches expected course counts per semester', () => {
    const expectedCounts: Record<string, number> = {
      'L1S1': 7,
      'L1S2': 8,
      'L2S1': 7,
      'L2S2': 8,
      'L3S1': 7,
      'L3S2': 8,
      'L4S1': 8,
      'L4S2': 8,
    }

    for (const level of levels) {
      for (const sem of level.semesters) {
        const key = `L${level.number}S${sem.number}`
        expect(sem.courses).toHaveLength(expectedCounts[key])
      }
    }
  })

  it('searches courses and topics via searchAcademic', () => {
    const stt151Hits = searchAcademic('STT151')
    expect(stt151Hits.some(h => h.kind === 'course' && h.to === '/course/stt151')).toBe(true)

    const regressionHits = searchAcademic('regression')
    expect(regressionHits.some(h => h.kind === 'topic')).toBe(true)
  })
})
