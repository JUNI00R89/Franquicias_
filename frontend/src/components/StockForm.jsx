import { useState } from 'react'

export default function StockForm({ product, onSave }) {
  const [stock, setStock] = useState(product.stock)
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    await onSave(product.id, Number(stock))
    setSaving(false)
  }

  return (
    <form className="stock-form" onSubmit={handleSubmit}>
      <input
        type="number"
        min="0"
        required
        aria-label={`Stock of ${product.name}`}
        value={stock}
        onChange={(event) => setStock(event.target.value)}
      />
      <button disabled={saving}>{saving ? 'Saving...' : 'Update'}</button>
    </form>
  )
}