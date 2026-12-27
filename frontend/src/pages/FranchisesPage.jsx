import { useEffect, useState } from 'react'
import { createFranchise, getFranchises } from '../api/client'
import SearchInput from '../components/SearchInput'
import StoreCard from '../components/StoreCard'
import { filterByName } from '../utils/filterByName'

export default function FranchisesPage() {
  const [franchises, setFranchises] = useState([])
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')

  const visibleFranchises = filterByName(franchises, search)

  // Carga la lista al abrir la pantalla
  useEffect(() => {
    getFranchises()
      .then(setFranchises)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault() // evita que se recargue la página
    setSaving(true)
    setError('')
    setMessage('')

    try {
      await createFranchise(name)
      setMessage('Franchise created.')
      setName('')
      setFranchises(await getFranchises())
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main>
      <h1>Franchises</h1>

      <form onSubmit={handleSubmit}>
        <input
          aria-label="Franchise name"
          placeholder="Franchise name"
          value={name}
          maxLength={100}
          onChange={(event) => setName(event.target.value)}
        />
        <button disabled={saving}>{saving ? 'Saving...' : 'Add'}</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}
      {message && <p className="success" role="status">{message}</p>}
      {loading && <p className="hint">Loading...</p>}
      {!loading && !error && franchises.length === 0 && <p className="hint">No franchises yet.</p>}

      {franchises.length > 0 && <SearchInput label="Search franchises" value={search} onChange={setSearch} />}
      {franchises.length > 0 && visibleFranchises.length === 0 && <p className="hint">No results for "{search}".</p>}

      <ul className="store-grid">
        {visibleFranchises.map((franchise) => (
          <StoreCard
            key={franchise.id}
            name={franchise.name}
            action="View branches"
            to={`/franchises/${franchise.id}/branches`}
          />
        ))}
      </ul>
    </main>
  )
}
