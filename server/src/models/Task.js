const mongoose = require('mongoose');

const STATUSES = ['todo', 'in-progress', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];
// Numeric rank lets MongoDB sort by priority (high > medium > low).
const PRIORITY_RANK = { low: 1, medium: 2, high: 3 };

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be one of: todo, in-progress, completed' },
      default: 'todo',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: 'Priority must be one of: low, medium, high' },
      default: 'medium',
    },
    priorityRank: { type: Number, default: 2 },
    dueDate: { type: Date, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Keep derived fields consistent every time a task is saved.
taskSchema.pre('validate', function (next) {
  this.priorityRank = PRIORITY_RANK[this.priority] || 2;
  if (this.status === 'completed' && !this.completedAt) this.completedAt = new Date();
  if (this.status !== 'completed') this.completedAt = null;
  next();
});

taskSchema.index({ status: 1, priority: 1 });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
module.exports.STATUSES = STATUSES;
module.exports.PRIORITIES = PRIORITIES;
