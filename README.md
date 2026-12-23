# Task Manager API

API REST para gerenciar tarefas, como o back-end de um Kanban simplificado.
Projeto de estudo de back-end.

## Funcionalidades

- Cadastro e login com JWT
- Criar, consultar, editar e excluir tarefas
- Status: pendente, em andamento e concluída
- Filtro por status e prioridade
- Cada usuário acessa apenas as próprias tarefas
- Validação de dados e tratamento de erros

## Tecnologias

Node.js, Express, PostgreSQL, Prisma, JWT, Zod e bcrypt.

## Como rodar

Requisitos: Node.js 22+ e PostgreSQL.

```bash
git clone https://github.com/matheucs1/task-manager-api.git
cd task-manager-api
npm install
cp .env.example .env
```

Preencha o `.env` com os dados do seu banco e um `JWT_SECRET`. Depois:

```bash
npx prisma migrate dev
npx prisma generate
node --watch src/server.js
```

## Endpoints

| Método | Rota | O que faz |
|---|---|---|
| POST | /auth/register | Cadastra usuário |
| POST | /auth/login | Faz login e devolve o token |
| GET | /tasks | Lista tarefas (`?status=` e `?priority=`) |
| POST | /tasks | Cria tarefa |
| GET | /tasks/:id | Consulta uma tarefa |
| PUT | /tasks/:id | Atualiza os campos enviados |
| DELETE | /tasks/:id | Exclui uma tarefa |

As rotas `/tasks` exigem o cabeçalho `Authorization: Bearer <token>`.

**status:** `pendente`, `em_andamento`, `concluida`
**priority:** `baixa`, `media`, `alta`
