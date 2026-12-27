import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { createProduct, deleteProduct, getProducts, updateStock } from '../api/client'
import StockForm from '../components/StockForm'
import SearchInput from '../components/SearchInput'
import StockBadge from '../components/StockBadge'
import StockSummary from '../components/StockSummary'
import { filterByName } from '../utils/filterByName'

export default function ProductsPage() {
  const { franchiseId, branchId } = useParams()
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [stock, setStock] = useState('0')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')

  const visibleProducts = filterByName(products, search)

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
    setMessage('')

    try {
      await createProduct(branchId, name, Number(stock))
      setMessage('Product created.')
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
    setMessage('')

    try {
      const updated = await updateStock(productId, newStock)
      // Reemplaza solo el producto que cambió
      setProducts((current) => current.map((p) => (p.id === updated.id ? updated : p)))
      setMessage(`Stock of ${updated.name} updated to ${updated.stock}.`)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(product) {
    // Pide confirmación porque no se puede deshacer
    if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return

    setError('')
    setMessage('')

    try {
      await deleteProduct(product.id)
      setProducts((current) => current.filter((p) => p.id !== product.id))
      setMessage(`${product.name} deleted.`)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main>
      <Link className="back" to={`/franchises/${franchiseId}/branches`}>← Back to branches</Link>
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
      {message && <p className="success" role="status">{message}</p>}
      {loading && <p className="hint">Loading...</p>}
      {!loading && !error && products.length === 0 && <p className="hint">No products yet.</p>}

      {products.length > 0 && <StockSummary products={products} />}
      {products.length > 0 && <SearchInput label="Search products" value={search} onChange={setSearch} />}
      {products.length > 0 && visibleProducts.length === 0 && <p className="hint">No results for "{search}".</p>}

      <ul className="product-list">
        {visibleProducts.map((product) => (
          <li key={product.id}>
            <div className="product-info">
              <span>{product.name}</span>
              <StockBadge stock={product.stock} />
            </div>
            <div className="product-actions">
              <StockForm product={product} onSave={handleStockSave} />
              <button
                type="button"
                className="delete"
                aria-label={`Delete ${product.name}`}
                onClick={() => handleDelete(product)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
