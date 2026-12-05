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
