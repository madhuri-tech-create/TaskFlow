const express = require('express');
const ctrl = require('../controllers/taskController');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.route('/').get(ctrl.getTasks).post(ctrl.createTask);

// Must be declared before "/:id" so "stats" is not treated as an id.
router.get('/stats', ctrl.getStats);

// Must be declared before "/:id" so "completed" is not treated as an id.
router.delete('/completed', ctrl.deleteCompletedTasks);

router
  .route('/:id')
  .get(validateObjectId, ctrl.getTask)
  .put(validateObjectId, ctrl.updateTask)
  .delete(validateObjectId, ctrl.deleteTask);

router.patch('/:id/complete', validateObjectId, ctrl.completeTask);

module.exports = router;
