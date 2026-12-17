export const api = 'https://dummyjson.com/products'
export const cartKey = 'omniStoreCart:dummyjson:v1'

// Fixed demo conversion, not a live exchange rate.
const rupeesPerDollar = 85

export async function getJSON(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    const error = new Error('Request failed')
    error.status = response.status
    throw error
  }
  return response.json()
}

export function toProduct(raw) {
  if (!Number.isSafeInteger(raw.id) || !raw.title || !Number.isFinite(raw.price)) {
    throw new Error('Invalid product')
  }
  return {
    ...raw,
    image: raw.thumbnail || raw.images?.[0],
    price: Math.round(raw.price * rupeesPerDollar * 100) / 100
  }
}

export function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem(cartKey) || '[]')
    if (!Array.isArray(items)) return []
    return items.filter(item =>
      Number.isSafeInteger(item?.id) && Number.isSafeInteger(item.qty) &&
      item.qty > 0 && typeof item.title === 'string' &&
      typeof item.image === 'string' && Number.isFinite(item.price) && item.price >= 0
    )
  } catch {
    return []
  }
}

export function addItem(items, product) {
  const { id, title, image, price } = product
  const existing = items.find(item => item.id === id)
  if (!existing) return [...items, { id, title, image, price, qty: 1 }]
  return items.map(item => item.id === id
    ? { id, title, image, price, qty: item.qty + 1 }
    : item)
}
