const BASE = import.meta.env.VITE_API_URL || '/api';

/** Small fetch wrapper: returns parsed JSON or throws an Error with .details. */
async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Make sure the backend is running.');
  }

  let json = null;
  try {
    json = await res.json();
  } catch {
    /* non-JSON response */
  }

  if (!res.ok) {
    const err = new Error(json?.message || `Request failed (${res.status})`);
    err.details = json?.details || [];
    throw err;
  }
  return json;
}

const toQuery = (params) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && qs.set(k, v));
  const s = qs.toString();
  return s ? `?${s}` : '';
};

export const api = {
  getTasks: (params = {}) => request(`/tasks${toQuery({ limit: 100, ...params })}`),
  getStats: () => request('/tasks/stats'),
  createTask: (data) => request('/tasks', { method: 'POST', body: data }),
  updateTask: (id, data) => request(`/tasks/${id}`, { method: 'PUT', body: data }),
  setCompleted: (id, completed) =>
    request(`/tasks/${id}/complete`, { method: 'PATCH', body: { completed } }),
  deleteTask: (id) => request(`/tasks/${id}`, { method: 'DELETE' }),
};
