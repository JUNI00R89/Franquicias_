import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <div className="app-header">
        <Link to="/">Franchise Manager</Link>
        <span>Your stores and their stock, in one place</span>
      </div>
      <div className="awning" aria-hidden="true" />
    </header>
  )
}
