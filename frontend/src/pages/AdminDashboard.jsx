import { useEffect, useState } from 'react'

export default function AdminDashboard({ auth, apiBase }) {
  const [counts, setCounts] = useState({ open: 0, inProgress: 0, resolved: 0 })
  const [list, setList] = useState([])
  const [error, setError] = useState('')

  async function load() {
    setError('')
    try {
      const [dashRes, listRes] = await Promise.all([
        fetch(`${apiBase}/admin/dashboard`, { headers: { Authorization: `Bearer ${auth.token}` } }),
        fetch(`${apiBase}/admin/complaints`, { headers: { Authorization: `Bearer ${auth.token}` } }),
      ])
      const dash = await dashRes.json()
      const complaints = await listRes.json()
      if (!dashRes.ok) throw new Error(dash.error || 'Dash failed')
      if (!listRes.ok) throw new Error(complaints.error || 'List failed')
      setCounts(dash)
      setList(complaints)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => { load() }, [])

  async function updateComplaint(id, update) {
    await fetch(`${apiBase}/admin/complaints/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` },
      body: JSON.stringify(update),
    })
    load()
  }

  return (
    <div className="grid gap-6">
      <h2 className="text-xl font-semibold">Admin Dashboard</h2>
      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="card text-center">
          <div className="text-gray-500 text-sm">Open</div>
          <div className="text-2xl font-semibold">{counts.open}</div>
        </div>
        <div className="card text-center">
          <div className="text-gray-500 text-sm">In Progress</div>
          <div className="text-2xl font-semibold">{counts.inProgress}</div>
        </div>
        <div className="card text-center">
          <div className="text-gray-500 text-sm">Resolved</div>
          <div className="text-2xl font-semibold">{counts.resolved}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="text-left p-3">Title</th>
              <th className="text-left p-3">User</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Priority</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Assigned To</th>
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map(c => (
              <tr key={c._id} className="border-b border-gray-200 dark:border-gray-700">
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.user?.name} ({c.user?.email})</td>
                <td className="p-3">{c.category}</td>
                <td className="p-3">{c.priority}</td>
                <td className="p-3">
                  <select className="rounded-lg border border-gray-300 px-3 py-2" value={c.status} onChange={e => updateComplaint(c._id, { status: e.target.value })}>
                    {['Open','In Progress','Resolved','Closed'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className="p-3">
                  <input className="rounded-lg border border-gray-300 px-3 py-2" defaultValue={c.assignedTo || ''} onBlur={e => updateComplaint(c._id, { assignedTo: e.target.value })} />
                </td>
                <td className="p-3">
                  <button className="btn-primary rounded-lg" onClick={() => updateComplaint(c._id, { status: 'Resolved' })}>Mark Resolved</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


