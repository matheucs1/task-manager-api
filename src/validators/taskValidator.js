// CONFERE OS DADOS DAS TAREFAS.

const { z } = require("zod");

// Regras de cada campo. enum = só aceita uma das opções da lista.
const status = z.enum(["pendente", "em_andamento", "concluida"]);
const priority = z.enum(["baixa", "média", "alta"]);
const title = z.string().trim().min(1, "O título é obrigatório").max(150, "O título deve ter no máximo 150 caracteres");
const description = z.string().trim().max(2000, "A descrição deve ter no máximo 2000 caracteres").nullable();

// Para criar: só o título é obrigatório.
const createTaskSchema = z.strictObject({
    title,
    description: description.optional(),
    status: status.optional(),
    priority: priority.optional(),
});

// Para alterar: qualquer campo, mas pelo menos um.
const updateTaskSchema = z
    .strictObject({ title, description, status, priority })
    .partial()
    .refine((data) => Object.keys(data).length > 0, 'Envie ao menos um campo');

// Filtros da listagem, como ?status=pendente
const listTasksSchema = z.strictObject({
    status: status.optional(),
    priority: priority.optional(),
});

// O número da tarefa na URL chega como texto; aqui vira número inteiro positivo.
const idSchema = z.coerce.number().int().positive().max(2147483647);

module.exports = { createTaskSchema, updateTaskSchema, listTasksSchema, idSchema };