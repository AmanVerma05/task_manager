import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Tasks from './pages/Tasks.jsx'
import { isAuthed } from './utils/auth.js'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthed() ? '/tasks' : '/login'} />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/tasks"
        element={
          <Protected>
            <Tasks />
          </Protected>
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

function Protected({ children }) {
  if (!isAuthed()) return <Navigate to="/login" replace />
  return children
}