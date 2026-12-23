const express = require("express");// ferramenta para criar APIs
const authRoutes = require('./routes/authRoutes');// endereços de cadastro e login
const taskRoutes = require('./routes/taskRoutes');// endereços das tarefas
const errorMiddleware = require('./middlewares/errorMiddleware');// trata os erros

const app = express();

app.use(express.json());

// Rota para saber se a API está no ar.
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
})

app.use("/auth", authRoutes);
app.use('/tasks', taskRoutes);

// Se nenhuma rota acima atendeu, o endereço não existe.
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});
app.use(errorMiddleware);


module.exports = app;