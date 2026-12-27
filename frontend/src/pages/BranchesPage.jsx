import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { createBranch, getBranches } from '../api/client'

export default function BranchesPage() {
  const { franchiseId } = useParams()
  const [branches, setBranches] = useState([])
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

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

    try {
      await createBranch(franchiseId, name)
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
      <Link to="/">← Back to franchises</Link>
      <h1>Branches</h1>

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
      {loading && <p>Loading...</p>}
      {!loading && !error && branches.length === 0 && <p>No branches yet.</p>}

      <ul>
        {branches.map((branch) => (
          <li key={branch.id}>
            <span>{branch.name}</span>
            <Link to={`/franchises/${franchiseId}/branches/${branch.id}/products`}>View products</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}