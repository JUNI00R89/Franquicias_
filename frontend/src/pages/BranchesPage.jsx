import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { createBranch, getBranches } from '../api/client'
import SearchInput from '../components/SearchInput'
import StoreCard from '../components/StoreCard'
import { filterByName } from '../utils/filterByName'

export default function BranchesPage() {
  const { franchiseId } = useParams()
  const [branches, setBranches] = useState([])
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')

  const visibleBranches = filterByName(branches, search)

  useEffect(() => {
    getBranches(franchiseId)
      .then(setBranches)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [franchiseId])

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      await createBranch(franchiseId, name)
      setMessage('Branch created.')
      setName('')
      setBranches(await getBranches(franchiseId))
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main>
      <Link className="back" to="/">← Back to franchises</Link>
      <div className="title-row">
        <h1>Branches</h1>
        <Link className="button-link" to={`/franchises/${franchiseId}/report`}>View stock report</Link>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          aria-label="Branch name"
          placeholder="Branch name"
          value={name}
          maxLength={100}
          onChange={(event) => setName(event.target.value)}
        />
        <button disabled={saving}>{saving ? 'Saving...' : 'Add'}</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}
      {message && <p className="success" role="status">{message}</p>}
      {loading && <p className="hint">Loading...</p>}
      {!loading && !error && branches.length === 0 && <p className="hint">No branches yet.</p>}

      {branches.length > 0 && <SearchInput label="Search branches" value={search} onChange={setSearch} />}
      {branches.length > 0 && visibleBranches.length === 0 && <p className="hint">No results for "{search}".</p>}

      <ul className="store-grid">
        {visibleBranches.map((branch) => (
          <StoreCard
            key={branch.id}
            name={branch.name}
            action="View products"
            to={`/franchises/${franchiseId}/branches/${branch.id}/products`}
          />
        ))}
      </ul>
    </main>
  )
}
