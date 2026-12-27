import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createFranchise, getFranchises } from '../api/client'

export default function FranchisesPage() {
  const [franchises, setFranchises] = useState([])
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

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

    try {
      await createFranchise(name)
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
      {loading && <p>Loading...</p>}
      {!loading && !error && franchises.length === 0 && <p>No franchises yet.</p>}

      <ul>
        {franchises.map((franchise) => (
          <li key={franchise.id}>
            <span>{franchise.name}</span>
            <Link to={`/franchises/${franchise.id}/branches`}>View branches</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}