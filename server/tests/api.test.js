// Integration tests: they call the RUNNING API (and therefore the real MongoDB).
// 1) Start the server (npm run dev in /server)   2) In another terminal run: npm test
const test = require('node:test');
const assert = require('node:assert/strict');

const BASE = process.env.API_URL || 'http://localhost:5000/api';

async function call(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, body: await res.json() };
}

const created = [];
test.after(async () => {
  for (const id of created) await call('DELETE', `/tasks/${id}`);
});

test('health check reports a connected database', async () => {
  const { status, body } = await call('GET', '/health');
  assert.equal(status, 200);
  assert.equal(body.database, 'connected');
});

test('POST /tasks creates a task with defaults', async () => {
  const { status, body } = await call('POST', '/tasks', { title: 'Test task alpha' });
  assert.equal(status, 201);
  assert.equal(body.data.status, 'todo');
  assert.equal(body.data.priority, 'medium');
  created.push(body.data._id);
});

test('POST /tasks rejects invalid input with 400 and details', async () => {
  const r1 = await call('POST', '/tasks', { title: 'ab' });
  assert.equal(r1.status, 400);
  assert.ok(r1.body.details.some((d) => d.field === 'title'));
  const r2 = await call('POST', '/tasks', { title: 'Valid title', priority: 'urgent' });
  assert.equal(r2.status, 400);
  const r3 = await call('POST', '/tasks', { title: 'Valid title', dueDate: 'not-a-date' });
  assert.equal(r3.status, 400);
});

test('GET /tasks/:id returns 400 for a bad id and 404 for an unknown id', async () => {
  assert.equal((await call('GET', '/tasks/123')).status, 400);
  assert.equal((await call('GET', '/tasks/64b7f0f0f0f0f0f0f0f0f0f0')).status, 404);
});

test('full CRUD + complete workflow', async () => {
  const c = await call('POST', '/tasks', { title: 'CRUD workflow task', priority: 'high', dueDate: '2030-01-01' });
  const id = c.body.data._id;
  created.push(id);

  const r = await call('GET', `/tasks/${id}`);
  assert.equal(r.body.data.title, 'CRUD workflow task');

  const u = await call('PUT', `/tasks/${id}`, { title: 'CRUD workflow updated', status: 'in-progress' });
  assert.equal(u.status, 200);
  assert.equal(u.body.data.status, 'in-progress');

  const done = await call('PATCH', `/tasks/${id}/complete`, {});
  assert.equal(done.body.data.status, 'completed');
  assert.ok(done.body.data.completedAt);

  const undone = await call('PATCH', `/tasks/${id}/complete`, { completed: false });
  assert.equal(undone.body.data.status, 'todo');
  assert.equal(undone.body.data.completedAt, null);

  const d = await call('DELETE', `/tasks/${id}`);
  assert.equal(d.status, 200);
  assert.equal((await call('GET', `/tasks/${id}`)).status, 404);
  created.pop();
});

test('search, filter and sort query parameters work', async () => {
  const a = await call('POST', '/tasks', { title: 'Zebra search-token', priority: 'low' });
  const b = await call('POST', '/tasks', { title: 'Apple search-token', priority: 'high', status: 'in-progress' });
  created.push(a.body.data._id, b.body.data._id);

  const s = await call('GET', '/tasks?search=search-token');
  assert.equal(s.body.data.length, 2);

  const f = await call('GET', '/tasks?search=search-token&priority=high');
  assert.equal(f.body.data.length, 1);
  assert.equal(f.body.data[0].title, 'Apple search-token');

  const o = await call('GET', '/tasks?search=search-token&sort=title&order=asc');
  assert.equal(o.body.data[0].title, 'Apple search-token');

  assert.equal((await call('GET', '/tasks?status=bogus')).status, 400);
  assert.equal((await call('GET', '/tasks?sort=bogus')).status, 400);
});

test('GET /tasks/stats returns consistent numbers from MongoDB', async () => {
  const { status, body } = await call('GET', '/tasks/stats');
  assert.equal(status, 200);
  const s = body.data;
  assert.equal(s.total, s.byStatus.todo + s.byStatus['in-progress'] + s.byStatus.completed);
  assert.equal(s.total, s.byPriority.low + s.byPriority.medium + s.byPriority.high);
});

test('unknown route returns a JSON 404', async () => {
  const { status, body } = await call('GET', '/nope');
  assert.equal(status, 404);
  assert.equal(body.success, false);
});

test('DELETE /tasks/completed deletes all completed tasks', async () => {
  // Create exactly 3 completed tasks that this test owns
  const a = await call('POST', '/tasks', { title: 'Delete me 1', status: 'completed' });
  const b = await call('POST', '/tasks', { title: 'Delete me 2', status: 'completed' });
  const c = await call('POST', '/tasks', { title: 'Delete me 3', status: 'completed' });
  created.push(a.body.data._id, b.body.data._id, c.body.data._id);

  // Create one open task that must NOT be deleted
  const keep = await call('POST', '/tasks', { title: 'Keep me', status: 'todo' });
  created.push(keep.body.data._id);

  const del = await call('DELETE', '/tasks/completed');
  assert.equal(del.status, 200);
  assert.equal(del.body.success, true);
  // deletedCount is at least 3 (may be more if other tests left completed tasks),
  // but we verify the response format and that no completed tasks remain.
  assert.ok(del.body.deletedCount >= 3, `Expected deletedCount >= 3, got ${del.body.deletedCount}`);

  // Verify no completed tasks remain in the system
  const all = await call('GET', '/tasks');
  assert.ok(all.body.data.every((t) => t.status !== 'completed'));
});
