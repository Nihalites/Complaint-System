import { useState } from 'react'

export default function Login({ auth, apiBase }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed')
      auth.login(data.token, data.user)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <h2 className="text-2xl font-semibold">Login</h2>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <input className="rounded-lg border border-gray-300 px-3 py-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="rounded-lg border border-gray-300 px-3 py-2" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit" className="btn-primary rounded-lg">Login</button>
    </form>
  )
}


