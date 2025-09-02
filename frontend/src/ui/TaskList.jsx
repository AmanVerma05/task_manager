import { useState } from 'react';
import TaskForm from './TaskForm.jsx';
import { getUser } from '../utils/auth.js';

export default function TaskList({ items, onUpdate, onDelete }) {
  if (!items.length) {
    return <div className="text-muted">No tasks yet.</div>;
  }
  return (
    <div className="vstack gap-2">
      {items.map(task => (
        <TaskRow
          key={task._id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

function TaskRow({ task, onUpdate, onDelete }) {
  const user = getUser();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const createdAt = new Date(task.createdAt).toLocaleString();

  async function handleDelete() {
    if (!confirm('Delete this task?')) return;
    setBusy(true);
    try {
      await onDelete(task._id);
    } finally {
      setBusy(false);
    }
  }

  async function handleInlineUpdate(input) {
    setBusy(true);
    try {
      await onUpdate(task._id, input);
      setEditing(false);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        {editing ? (
          <TaskForm initial={task} onSubmit={handleInlineUpdate} />
        ) : (
          <div className="d-flex flex-column flex-md-row align-items-md-center">
            <div className="me-auto">
              <div className="fw-semibold">{task.title}</div>
              <div className="text-muted small">
                Status: <span className="text-capitalize">{task.status}</span> • Created: {createdAt} • Created by: {user?.email}
              </div>
            </div>

            <div className="d-flex gap-2 mt-2 mt-md-0">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => setEditing(true)}
                disabled={busy}
              >
                Edit
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={handleDelete}
                disabled={busy}
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
