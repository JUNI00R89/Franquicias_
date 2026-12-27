import { Link } from 'react-router-dom'

// Tarjeta con forma de tienda. La usan franquicias y sucursales
export default function StoreCard({ name, action, to }) {
  return (
    <li>
      <Link className="store-card" to={to}>
        <span className="awning" aria-hidden="true" />
        <span className="store-name">{name}</span>
        <span className="store-action">{action} →</span>
      </Link>
    </li>
  )
}
