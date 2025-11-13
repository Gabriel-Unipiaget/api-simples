const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Conexão com MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado ao MongoDB"))
  .catch(err => console.error("❌ Erro MongoDB:", err));

// Modelo simples
const TarefaSchema = new mongoose.Schema({
  nome: String,
  concluida: Boolean
});

const Tarefa = mongoose.model("Tarefa", TarefaSchema);

// Rotas básicas
app.get("/", (req, res) => {
  res.send("API online 🚀");
});

// Criar tarefa
app.post("/tarefas", async (req, res) => {
  try {
    const tarefa = await Tarefa.create(req.body);
    res.json(tarefa);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Listar tarefas
app.get("/tarefas", async (req, res) => {
  const tarefas = await Tarefa.find();
  res.json(tarefas);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
