import { getStockStatus } from '../utils/stock'

export default function StockBadge({ stock }) {
  const status = getStockStatus(stock)
  return <span className={`badge ${status.className}`}>{status.label} ({stock})</span>
}
