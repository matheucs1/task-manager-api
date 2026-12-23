const { z } = require("zod");

const status = z.enum(["pendente", "em_andamento", "concluida"]);
const priority = z.enum(["baixa", "média", "alta"]);
const title = z.string().trim().min(1, "O título é obrigatório").max(150, "O título deve ter no máximo 150 caracteres");
const description = z.string().trim().max(2000, "A descrição deve ter no máximo 2000 caracteres").nullable();

const createTaskSchema = z.strictObject({
    title,
    description: description.optional(),
    status: status.optional(),
    priority: priority.optional(),
});

const updateTaskSchema = z
    .strictObject({ title, description, status, priority })
    .partial()
    .refine((data) => Object.keys(data).length > 0, 'Envie ao menos um campo');

const listTasksSchema = z.strictObject({
    status: status.optional(),
    priority: priority.optional(),
});

const idSchema = z.coerce.number().int().positive().max(2147483647);

module.exports = { createTaskSchema, updateTaskSchema, listTasksSchema, idSchema };