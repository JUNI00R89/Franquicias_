import { LOW_STOCK_LIMIT } from '../utils/stock'

export default function StockSummary({ products }) {
  const totalUnits = products.reduce((total, product) => total + product.stock, 0)
  const toRestock = products.filter((product) => product.stock <= LOW_STOCK_LIMIT).length

  return (
    <dl className="summary">
      <div><dt>Products</dt><dd>{products.length}</dd></div>
      <div><dt>Total units</dt><dd>{totalUnits}</dd></div>
      <div><dt>To restock</dt><dd>{toRestock}</dd></div>
    </dl>
  )
}
