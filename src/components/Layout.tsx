import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  BookOpen,
  Download,
  FileText,
  House,
  Info,
  List,
  Map,
  Menu,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react'
import { findCourse } from '../data'
import { SearchBox } from './SearchBox'
import { CoursePanel } from './CoursePanel'
import { InstallToast } from './InstallToast'
import { useInstallApp } from '../lib/install'
import { readJson, writeJson } from '../lib/storage'

const SIDEBAR_STORAGE_KEY = 'ss-side-collapsed'
const COURSE_PANEL_STORAGE_KEY = 'ss-course-panel'

export const navItems = [
  { to: '/', label: 'Home', icon: House },
  { to: '/library', label: 'Academic Library', icon: BookOpen },
  { to: '/roadmaps', label: 'Roadmaps', icon: Map },
  { to: '/notes', label: 'My Notes', icon: NotebookPen },
  { to: '/pdfs', label: 'PDF Library', icon: FileText },
  { to: '/about', label: 'About', icon: Info },
]

export function Layout() {
  const [collapsed, setCollapsed] = useState<boolean>(() => readJson<boolean>(SIDEBAR_STORAGE_KEY, false) === true)
  const [desktopCoursePanelOpen, setDesktopCoursePanelOpen] = useState<boolean>(
    () => readJson<boolean>(COURSE_PANEL_STORAGE_KEY, true) !== false,
  )
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileCoursePanelOpen, setMobileCoursePanelOpen] = useState(false)
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 980px)').matches
      : false,
  )
  const { pathname, hash } = useLocation()
  const courseMatch = pathname.match(/^\/course\/([^/]+)(?:\/([^/]+))?/)
  const courseId = courseMatch?.[1]
  const topicSlug = courseMatch?.[2]
  const course = courseId ? findCourse(courseId) : undefined
  const isCourseRoute = pathname.startsWith('/course/') && Boolean(course)

  const [panelSearchFocus, setPanelSearchFocus] = useState(0)
  const { installed, toast, openInstallBar, triggerInstall, dismissToast } = useInstallApp()

  const isMobileRef = useRef(isMobile)
  isMobileRef.current = isMobile

  const setSidebarCollapsed = (next: boolean) => {
    setCollapsed(next)
    writeJson(SIDEBAR_STORAGE_KEY, next)
  }

  const setCoursePanelSaved = (next: boolean) => {
    setDesktopCoursePanelOpen(next)
    writeJson(COURSE_PANEL_STORAGE_KEY, next)
  }

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(max-width: 980px)')
    const onChange = () => {
      setIsMobile(mq.matches)
      if (!mq.matches) {
        setMobileOpen(false)
        setMobileCoursePanelOpen(false)
      }
    }
    onChange()
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileCoursePanelOpen(false)
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView?.()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        if (isMobileRef.current) setMobileCoursePanelOpen(false)
      }
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  const isRail = !isMobile && (isCourseRoute || collapsed)
  const coursePanelOpen = isMobile ? mobileCoursePanelOpen : desktopCoursePanelOpen
  const showBackdrop = mobileOpen || (isMobile && isCourseRoute && mobileCoursePanelOpen)
  const link = ({ isActive }: { isActive: boolean }) => (isActive ? 'nav-link active' : 'nav-link')

  const handleToggleButton = () => {
    if (isCourseRoute && !isMobile) {
      setCoursePanelSaved(!desktopCoursePanelOpen)
    } else {
      setSidebarCollapsed(!collapsed)
    }
  }

  const toggleExpanded = isCourseRoute ? desktopCoursePanelOpen : !isRail
  const toggleLabel = isCourseRoute
    ? (desktopCoursePanelOpen ? 'Hide course panel' : 'Show course panel')
    : (isRail ? 'Expand sidebar' : 'Collapse sidebar')

  return (
    <div className="shell">
      <a className="skip" href="#main">Skip to content</a>

      {showBackdrop && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={() => {
            setMobileOpen(false)
            setMobileCoursePanelOpen(false)
          }}
        />
      )}

      <aside
        className={`sidebar${isRail ? ' collapsed' : ''}${mobileOpen ? ' mobile-open' : ''}`}
        aria-label="Sidebar"
      >
        <div className="sidebar-head">
          <NavLink
            to="/"
            className="brand"
            aria-label="Study Sphere"
            title="Study Sphere"
            onClick={() => setMobileOpen(false)}
          >
            <span className="brand-mark" aria-hidden>σ</span>
            <span className="brand-name">Study Sphere</span>
          </NavLink>
          <button
            type="button"
            className="collapse-btn"
            aria-label={toggleLabel}
            aria-expanded={toggleExpanded}
            title={toggleLabel}
            onClick={handleToggleButton}
          >
            {toggleExpanded ? <PanelLeftClose size={18} aria-hidden /> : <PanelLeftOpen size={18} aria-hidden />}
          </button>
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="Close navigation menu"
            title="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        <div className="sidebar-search">
          <SearchBox
            collapsed={isRail}
            onExpandAndFocus={() => {
              if (isCourseRoute) {
                setCoursePanelSaved(true)
                setPanelSearchFocus(t => t + 1)
              } else {
                setSidebarCollapsed(false)
              }
            }}
            onNavigate={() => setMobileOpen(false)}
          />
        </div>

        <nav className="sidebar-nav" aria-label="Main">
          {navItems.map(n => {
            const Icon = n.icon
            return (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={link}
                title={n.label}
                aria-label={n.label}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18} className="nav-icon" aria-hidden />
                <span className="nav-label">{n.label}</span>
              </NavLink>
            )
          })}
        </nav>

        {!installed && (
          <div className="sidebar-foot">
            <button
              type="button"
              className="btn install-btn"
              title="Install app"
              aria-label="Install app"
              onClick={() => {
                setMobileOpen(false)
                openInstallBar()
              }}
            >
              <Download size={16} aria-hidden />
              <span className="install-label">Install app</span>
            </button>
          </div>
        )}
      </aside>

      {isCourseRoute && course && (
        <CoursePanel
          course={course}
          topicSlug={topicSlug}
          open={coursePanelOpen}
          isMobile={isMobile}
          searchFocusTick={panelSearchFocus}
          onClose={() => {
            if (isMobile) setMobileCoursePanelOpen(false)
            else setCoursePanelSaved(false)
          }}
          onNavigate={() => {
            if (isMobile) setMobileCoursePanelOpen(false)
          }}
        />
      )}

      <div
        className="content-col"
        onClick={() => {
          if (!isMobile && isCourseRoute && desktopCoursePanelOpen) {
            setCoursePanelSaved(false)
          }
        }}
      >
        <header className="mobile-topbar">
          <button
            type="button"
            className="menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            title="Open navigation menu"
            onClick={() => {
              setMobileCoursePanelOpen(false)
              setMobileOpen(true)
            }}
          >
            <Menu size={22} aria-hidden />
          </button>
          <NavLink to="/" className="brand mobile-brand" aria-label="Study Sphere" title="Study Sphere">
            <span className="brand-mark" aria-hidden>σ</span>
            <span className="brand-name">Study Sphere</span>
          </NavLink>
          {isCourseRoute && (
            <button
              type="button"
              className="btn mobile-topics-btn"
              aria-label="Open course topics"
              aria-expanded={mobileCoursePanelOpen}
              title="Course topics"
              onClick={() => {
                setMobileOpen(false)
                setMobileCoursePanelOpen(true)
              }}
            >
              <List size={16} aria-hidden />
              <span>Topics</span>
            </button>
          )}
        </header>
        <main id="main"><Outlet /></main>
        <footer className="footer"><span>Study Sphere</span><span>Static site. Your notes and links stay in this browser.</span></footer>
      </div>

      <InstallToast toast={toast} onInstall={triggerInstall} onDismiss={dismissToast} />
    </div>
  )
}
