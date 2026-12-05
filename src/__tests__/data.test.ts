import { describe, expect, it } from 'vitest'
import { allCourses, findCourse, findTopic, searchAcademic } from '../data'
import { erf, normalCdf, normalPdf, withinK } from '../lib/normal'
import { isSafeUrl } from '../pages/Pdfs'
import {
  INSTALL_MESSAGES,
  getFallbackMessage,
  isIosDevice,
  isStandaloneApp,
  resolveInstallMessage,
  stripInstallQueryParam,
} from '../lib/install'

describe('academic data', () => {
  it('has unique course ids', () => {
    const ids = allCourses.map(c => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('has unique topic slugs within each course', () => {
    for (const c of allCourses) expect(new Set(c.topics.map(t => t.slug)).size).toBe(c.topics.length)
  })
  it('resolves hierarchy position', () => {
    expect(findCourse('stt-251')).toMatchObject({ level: 2, semester: 1 })
  })
  it('finds topics with prev/next neighbours', () => {
    const f = findTopic('stt-101', 'central-tendency')!
    expect(f.prev?.slug).toBe('frequency-distribution')
    expect(f.next?.slug).toBe('dispersion')
    expect(findTopic('stt-101', 'nope')).toBeUndefined()
  })
  it('searches courses and topics', () => {
    expect(searchAcademic('eigen')[0].to).toBe('/course/stt-163/eigenvalues-and-eigenvectors')
    expect(searchAcademic('linear')[0].kind).toBe('course')
    expect(searchAcademic('   ')).toEqual([])
    expect(searchAcademic('zzzz')).toEqual([])
  })
})

describe('normal distribution maths', () => {
  it('pdf peak equals 1/sqrt(2π) for the standard normal', () => {
    expect(normalPdf(0, 0, 1)).toBeCloseTo(0.3989423, 6)
  })
  it('erf and cdf match known values', () => {
    expect(erf(1)).toBeCloseTo(0.8427008, 6)
    expect(normalCdf(0)).toBeCloseTo(0.5, 7)
    expect(normalCdf(1.96)).toBeCloseTo(0.9750021, 5)
  })
  it('gives the 68–95–99.7 rule', () => {
    expect(withinK(1)).toBeCloseTo(0.6826895, 5)
    expect(withinK(2)).toBeCloseTo(0.9544997, 5)
    expect(withinK(3)).toBeCloseTo(0.9973002, 5)
  })
})

describe('PDF link safety', () => {
  it('accepts web links and rejects script/garbage', () => {
    expect(isSafeUrl('https://drive.google.com/file/d/abc/view')).toBe(true)
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeUrl('not a url')).toBe(false)
  })
})

describe('install detection and messages', () => {
  it('detects iPhone, iPad, and iPadOS reporting as Mac with touch', () => {
    expect(isIosDevice({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)' })).toBe(true)
    expect(isIosDevice({ userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)' })).toBe(true)
    expect(isIosDevice({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 5 })).toBe(true)
    expect(isIosDevice({ userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0 })).toBe(false)
    expect(isIosDevice({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', platform: 'Win32', maxTouchPoints: 10 })).toBe(false)
  })

  it('detects standalone or installed app state across all signals', () => {
    expect(isStandaloneApp({ installedFlag: true })).toBe(true)
    expect(isStandaloneApp({ navigatorStandalone: true })).toBe(true)
    expect(isStandaloneApp({ matchMedia: q => ({ matches: q === '(display-mode: standalone)' }) })).toBe(true)
    expect(isStandaloneApp({ matchMedia: q => ({ matches: q === '(display-mode: fullscreen)' }) })).toBe(true)
    expect(isStandaloneApp({ matchMedia: () => ({ matches: false }), navigatorStandalone: false, installedFlag: false })).toBe(false)
  })

  it('chooses the right message for each install outcome', () => {
    const iosNav = { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)' }
    const desktopNav = { userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Firefox/130.0', platform: 'Linux x86_64', maxTouchPoints: 0 }

    expect(resolveInstallMessage({ standalone: true, outcome: 'unavailable', nav: desktopNav })).toBe(INSTALL_MESSAGES.alreadyInstalled)
    expect(resolveInstallMessage({ standalone: false, outcome: 'accepted', nav: desktopNav })).toBe(INSTALL_MESSAGES.installed)
    expect(resolveInstallMessage({ standalone: false, outcome: 'dismissed', nav: desktopNav })).toBeNull()
    expect(resolveInstallMessage({ standalone: false, outcome: 'error', nav: iosNav })).toBe(INSTALL_MESSAGES.fallbackIos)
    expect(resolveInstallMessage({ standalone: false, outcome: 'unavailable', nav: iosNav })).toBe(INSTALL_MESSAGES.fallbackIos)
    expect(resolveInstallMessage({ standalone: false, outcome: 'unavailable', nav: desktopNav })).toBe(INSTALL_MESSAGES.fallbackOther)
    expect(getFallbackMessage(iosNav)).toBe(INSTALL_MESSAGES.fallbackIos)
    expect(getFallbackMessage(desktopNav)).toBe(INSTALL_MESSAGES.fallbackOther)
  })

  it('strips only the install query parameter while keeping hash and other params', () => {
    expect(stripInstallQueryParam({ pathname: '/Study-Sphere/', search: '?install=1&foo=bar', hash: '#/library' })).toEqual({
      hadInstall: true,
      nextUrl: '/Study-Sphere/?foo=bar#/library',
    })
    expect(stripInstallQueryParam({ pathname: '/Study-Sphere/', search: '?install', hash: '#/notes' })).toEqual({
      hadInstall: true,
      nextUrl: '/Study-Sphere/#/notes',
    })
    expect(stripInstallQueryParam({ pathname: '/Study-Sphere/', search: '?foo=bar', hash: '#/notes' })).toEqual({
      hadInstall: false,
      nextUrl: '/Study-Sphere/?foo=bar#/notes',
    })
  })
})
