import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { createProduct, getProducts, updateStock } from '../api/client'
import StockForm from '../components/StockForm'

export default function ProductsPage() {
  const { franchiseId, branchId } = useParams()
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [stock, setStock] = useState('0')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getProducts(branchId)
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [branchId])

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')

    try {
      await createProduct(branchId, name, Number(stock))
      setName('')
      setStock('0')
      setProducts(await getProducts(branchId))
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleStockSave(productId, newStock) {
    setError('')

    try {
      const updated = await updateStock(productId, newStock)
      // Reemplaza solo el producto que cambió
      setProducts((current) => current.map((p) => (p.id === updated.id ? updated : p)))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main>
      <Link to={`/franchises/${franchiseId}/branches`}>← Back to branches</Link>
      <h1>Products</h1>

      <form onSubmit={handleSubmit}>
        <input
          aria-label="Product name"
          placeholder="Product name"
          value={name}
          maxLength={100}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          className="stock-input"
          type="number"
          min="0"
          required
          aria-label="Initial stock"
          value={stock}
          onChange={(event) => setStock(event.target.value)}
        />
        <button disabled={saving}>{saving ? 'Saving...' : 'Add'}</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && products.length === 0 && <p>No products yet.</p>}

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <span>{product.name} (stock: {product.stock})</span>
            <StockForm product={product} onSave={handleStockSave} />
          </li>
        ))}
      </ul>
    </main>
  )
}