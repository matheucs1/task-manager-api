const express = require("express");
const authRoutes = require('./routes/authRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
})

const taskRoutes = require('./routes/taskRoutes');

app.use("/auth", authRoutes);
app.use('/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});
app.use(errorMiddleware);


module.exports = app;