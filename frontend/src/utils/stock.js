// A partir de esta cantidad (o menos) avisamos de que hay que reponer
export const LOW_STOCK_LIMIT = 5

export function getStockStatus(stock) {
  if (stock === 0) return { label: 'Out of stock', className: 'badge-out' }
  if (stock <= LOW_STOCK_LIMIT) return { label: 'Low stock', className: 'badge-low' }
  return { label: 'In stock', className: 'badge-ok' }
}
