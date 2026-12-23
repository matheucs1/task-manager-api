const taskService = require('../services/taskService');
const {
  createTaskSchema,
  updateTaskSchema,
  listTasksSchema,
  idSchema,
} = require('../validators/taskValidator');

async function list(req, res) {
  res.json(await taskService.list(req.userId, listTasksSchema.parse(req.query)));
}

async function create(req, res) {
  const data = createTaskSchema.parse(req.body);
  res.status(201).json(await taskService.create(req.userId, data));
}

async function show(req, res) {
  res.json(await taskService.findById(req.userId, idSchema.parse(req.params.id)));
}

async function update(req, res) {
  const id = idSchema.parse(req.params.id);
  const data = updateTaskSchema.parse(req.body);
  res.json(await taskService.update(req.userId, id, data));
}

async function remove(req, res) {
  await taskService.remove(req.userId, idSchema.parse(req.params.id));
  res.status(204).end();
}

module.exports = { list, create, show, update, remove };