import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client.js'
import { clearAuth, getToken, getUser } from '../utils/auth.js'
import TaskForm from '../ui/TaskForm.jsx'
import TaskList from '../ui/TaskList.jsx'

const statusOptions = ['all', 'pending', 'in-progress', 'completed']

export default function Tasks() {
  const nav = useNavigate()
  const token = getToken()
  const user = getUser()

  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const filtered = useMemo(() => {
    if (filter === 'all') return tasks
    return tasks.filter(t => t.status === filter)
  }, [tasks, filter])

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await api.getTasks(token)
      setTasks(data)
    } catch (err) {
      if (err.status === 401) {
        clearAuth()
        nav('/login')
        return
      }
      setError(err.message || 'Failed to fetch tasks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  async function handleCreate(input) {
    const created = await api.createTask(token, input)
    setTasks(prev => [created, ...prev])
  }

  async function handleUpdate(id, input) {
    const updated = await api.updateTask(token, id, input)
    setTasks(prev => prev.map(t => (t._id === id ? updated : t)))
  }

  async function handleDelete(id) {
    await api.deleteTask(token, id)
    setTasks(prev => prev.filter(t => t._id !== id))
  }

  function logout() {
    clearAuth()
    nav('/login')
  }

  return (
    <div className="container container-narrow py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">Tasks</h3>
        <div className="d-flex align-items-center gap-2">
          <span className="text-muted small">{user?.email}</span>
          <button className="btn btn-outline-secondary btn-sm" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <TaskForm onSubmit={handleCreate} />
        </div>
      </div>

      <div className="d-flex gap-2 align-items-center mb-2">
        <label className="form-label mb-0 me-2">Filter:</label>
        <select
          className="form-select w-auto"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <button className="btn btn-outline-primary btn-sm ms-auto" onClick={load}>
          Refresh
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <div className="text-muted">Loading…</div>
      ) : (
        <TaskList
          items={filtered}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}