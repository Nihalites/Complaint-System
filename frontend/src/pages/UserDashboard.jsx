import { useEffect, useState } from 'react'

export default function UserDashboard({ auth, apiBase }) {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ title: '', description: '', category: '', priority: 'Low' })

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${apiBase}/complaints/mine`, {
        headers: { Authorization: `Bearer ${auth.token}` },
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to load')
      setList(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function onCreate(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${apiBase}/complaints`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Create failed')
      setForm({ title: '', description: '', category: '', priority: 'Low' })
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function onDelete(id) {
    if (!confirm('Delete complaint?')) return
    const res = await fetch(`${apiBase}/complaints/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${auth.token}` },
    })
    if (res.ok) load()
  }

  return (
    <div className="grid gap-6">
      <h2 className="text-xl font-semibold">My Complaints</h2>
      {error && <div className="text-red-600 text-sm">{error}</div>}

      <form onSubmit={onCreate} className="grid gap-3">
        <div className="grid md:grid-cols-2 gap-3">
          <input className="rounded-lg border border-gray-300 px-3 py-2" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input className="rounded-lg border border-gray-300 px-3 py-2" placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        </div>
        <textarea className="rounded-lg border border-gray-300 px-3 py-2" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <div className="flex items-center gap-3">
          <select className="rounded-lg border border-gray-300 px-3 py-2" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
            {['Low','Medium','High','Critical'].map(p => <option key={p}>{p}</option>)}
          </select>
          <button type="submit" className="btn-primary rounded-lg">Create Complaint</button>
        </div>
      </form>

      {loading ? <div>Loading...</div> : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="text-left p-3">Title</th>
                <th className="text-left p-3">Category</th>
                <th className="text-left p-3">Priority</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Created</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map(c => (
                <tr key={c._id} className="border-b border-gray-200 dark:border-gray-700">
                  <td className="p-3">{c.title}</td>
                  <td className="p-3">{c.category}</td>
                  <td className="p-3">{c.priority}</td>
                  <td className="p-3">{c.status}</td>
                  <td className="p-3">{new Date(c.createdAt).toLocaleString()}</td>
                  <td className="p-3">
                    <button className="btn-outline rounded-lg" onClick={() => onDelete(c._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}


