const BASE = import.meta.env.VITE_API_URL || ''

export async function sendMessage(form) {
  const res = await fetch(`${BASE}/api/contact`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Could not reach the server. Try again.')
  return data
}
