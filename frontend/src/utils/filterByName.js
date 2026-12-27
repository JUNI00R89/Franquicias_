// Filtra por nombre sin distinguir mayúsculas de minúsculas
export function filterByName(items, search) {
  const text = search.trim().toLowerCase()
  return items.filter((item) => item.name.toLowerCase().includes(text))
}
