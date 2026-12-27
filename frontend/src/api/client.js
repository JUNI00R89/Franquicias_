async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  const data = await response.json().catch(() => null)

  // fetch no falla con un 400 o un 404: hay que comprobarlo
  if (!response.ok) {
    const validationErrors = data?.errors && Object.values(data.errors).flat().join(' ')
    throw new Error(validationErrors || data?.title || 'Could not reach the server.')
  }

  return data
}

export const getFranchises = () => request('/franchises')

export const createFranchise = (name) =>
  request('/franchises', { method: 'POST', body: JSON.stringify({ name }) })

export const getBranches = (franchiseId) => request(`/franchises/${franchiseId}/branches`)

export const createBranch = (franchiseId, name) =>
  request(`/franchises/${franchiseId}/branches`, { method: 'POST', body: JSON.stringify({ name }) })