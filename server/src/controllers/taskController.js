const Task = require('../models/Task');
const { STATUSES, PRIORITIES } = require('../models/Task');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const SORT_FIELDS = {
  createdAt: 'createdAt',
  dueDate: 'dueDate',
  priority: 'priorityRank',
  title: 'title',
};
// Only these fields may be set by the client (prevents mass-assignment).
const EDITABLE = ['title', 'description', 'status', 'priority', 'dueDate'];
const pick = (body = {}) =>
  EDITABLE.reduce((acc, key) => (body[key] !== undefined ? { ...acc, [key]: body[key] } : acc), {});

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Helper to convert MongoDB aggregation results to a map of field values
const toMap = (rows, keys) =>
  keys.reduce((acc, k) => ({ ...acc, [k]: rows.find((r) => r._id === k)?.n || 0 }), {});

// GET /api/tasks?search=&status=&priority=&sort=&order=&page=&limit=
exports.getTasks = asyncHandler(async (req, res) => {
  const { search, status, priority, sort = 'createdAt', order = 'desc' } = req.query;
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 100);

  const filter = {};
  if (status) {
    if (!STATUSES.includes(status)) throw new AppError(`Invalid status filter: ${status}`, 400);
    filter.status = status;
  }
  if (priority) {
    if (!PRIORITIES.includes(priority)) throw new AppError(`Invalid priority filter: ${priority}`, 400);
    filter.priority = priority;
  }
  if (typeof search === 'string' && search.trim()) {
    const rx = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ title: rx }, { description: rx }];
  }

  if (!SORT_FIELDS[sort]) throw new AppError(`Invalid sort field: ${sort}`, 400);
  if (!['asc', 'desc'].includes(order)) throw new AppError('Order must be "asc" or "desc"', 400);
  const sortSpec = { [SORT_FIELDS[sort]]: order === 'asc' ? 1 : -1, _id: -1 };

  const [data, total] = await Promise.all([
    Task.find(filter).sort(sortSpec).skip((page - 1) * limit).limit(limit),
    Task.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data,
    pagination: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
  });
});

// GET /api/tasks/stats  (all numbers are computed by a MongoDB aggregation)
exports.getStats = asyncHandler(async (req, res) => {
  const startOfToday = new Date(new Date().toISOString().slice(0, 10)); // UTC midnight

  const [result] = await Task.aggregate([
    {
      $facet: {
        total: [{ $count: 'n' }],
        byStatus: [{ $group: { _id: '$status', n: { $sum: 1 } } }],
        byPriority: [{ $group: { _id: '$priority', n: { $sum: 1 } } }],
        overdue: [
          { $match: { status: { $ne: 'completed' }, dueDate: { $lt: startOfToday } } },
          { $count: 'n' },
        ],
        highOpen: [
          { $match: { status: { $ne: 'completed' }, priority: 'high' } },
          { $count: 'n' },
        ],
      },
    },
  ]);

  const total = result.total[0]?.n || 0;
  const byStatus = toMap(result.byStatus, STATUSES);
  const byPriority = toMap(result.byPriority, PRIORITIES);

  res.json({
    success: true,
    data: {
      total,
      byStatus,
      byPriority,
      overdue: result.overdue[0]?.n || 0,
      highPriorityOpen: result.highOpen[0]?.n || 0,
      completionRate: total ? Math.round((byStatus.completed / total) * 100) : 0,
    },
  });
});

// GET /api/tasks/:id
exports.getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new AppError('Task not found', 404);
  res.json({ success: true, data: task });
});

// POST /api/tasks
exports.createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(pick(req.body));
  res.status(201).json({ success: true, data: task });
});

// PUT /api/tasks/:id  (load -> set -> save so validators and hooks always run)
exports.updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new AppError('Task not found', 404);
  task.set(pick(req.body));
  await task.save();
  res.json({ success: true, data: task });
});

// PATCH /api/tasks/:id/complete  body (optional): { "completed": true | false }
exports.completeTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new AppError('Task not found', 404);
  const completed = req.body?.completed !== false;
  task.status = completed ? 'completed' : 'todo';
  await task.save();
  res.json({ success: true, data: task });
});

// DELETE /api/tasks/:id
exports.deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw new AppError('Task not found', 404);
  res.json({ success: true, message: 'Task deleted', data: { _id: task._id } });
});

// DELETE /api/tasks/completed  (deletes all tasks with status "completed")
exports.deleteCompletedTasks = asyncHandler(async (req, res) => {
  const result = await Task.deleteMany({ status: 'completed' });
  res.json({
    success: true,
    message: `Deleted ${result.deletedCount} completed task(s)`,
    deletedCount: result.deletedCount,
  });
});