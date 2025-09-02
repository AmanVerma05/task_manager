const API = import.meta.env.VITE_API_URL;

async function request(path, { method = 'GET', token, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      msg = data.message || data.errors?.[0]?.msg || msg;
    } catch { " " }
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: { email, password } }),
  getTasks: (token) => request('/tasks', { token }),
  createTask: (token, payload) =>
    request('/tasks', { method: 'POST', token, body: payload }),
  updateTask: (token, id, payload) =>
    request(`/tasks/${id}`, { method: 'PUT', token, body: payload }),
  deleteTask: (token, id) =>
    request(`/tasks/${id}`, { method: 'DELETE', token })
};
