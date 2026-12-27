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

export const getReport = (franchiseId) => request(`/franchises/${franchiseId}/report`)

export const getProducts = (branchId) => request(`/branches/${branchId}/products`)

export const createProduct = (branchId, name, stock) =>
  request(`/branches/${branchId}/products`, { method: 'POST', body: JSON.stringify({ name, stock }) })

export const updateStock = (productId, stock) =>
  request(`/products/${productId}/stock`, { method: 'PATCH', body: JSON.stringify({ stock }) })

export const deleteProduct = (productId) => request(`/products/${productId}`, { method: 'DELETE' })
