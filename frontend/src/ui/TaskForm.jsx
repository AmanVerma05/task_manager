import { useState } from 'react'

export default function TaskForm({ onSubmit, initial }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [status, setStatus] = useState(initial?.status || 'pending')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Title is required')
      return
    }
    setError('')
    setSaving(true)
    try {
      await onSubmit({ title: title.trim(), status })
      if (!initial) {
        setTitle('')
        setStatus('pending')
      }
    } catch (err) {
      setError(err.message || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="row g-2 align-items-end">
      <div className="col-12 col-md-6">
        <label className="form-label">Title</label>
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Finish assignment"
          required
        />
      </div>
      <div className="col-12 col-md-3">
        <label className="form-label">Status</label>
        <select
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">pending</option>
          <option value="in-progress">in-progress</option>
          <option value="completed">completed</option>
        </select>
      </div>
      <div className="col-12 col-md-3">
        <button className="btn btn-primary w-100" disabled={saving}>
          {initial ? 'Update' : 'Add'}
        </button>
      </div>
      {error && <div className="col-12"><div className="alert alert-danger mt-2">{error}</div></div>}
    </form>
  )
}