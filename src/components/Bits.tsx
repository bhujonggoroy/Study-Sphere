import { NavLink } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export function PageHeading({ title, desc }: { title: string; desc?: string }) {
  return <div className="page-heading"><h1>{title}</h1>{desc && <p>{desc}</p>}</div>
}

export function Breadcrumbs({ trail }: { trail: { label: string; to?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {trail.map((c, i) => (
        <span key={c.label}>
          {i > 0 && <ChevronRight size={13} aria-hidden />}
          {c.to ? <NavLink to={c.to}>{c.label}</NavLink> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return <div className="empty"><b>{title}</b>{children && <p>{children}</p>}</div>
}

export const STATUS_LABEL = { outline: 'Outline only', draft: 'Draft', ready: 'Ready' } as const
