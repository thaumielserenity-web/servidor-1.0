import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Mensagens ficam em memória (somem se o servidor reiniciar — ok para teste)
let messages = [];
let nextId = 1;

// Pega mensagens novas (opcional ?after=ID para pegar só as mais recentes)
app.get("/messages", (req, res) => {
  const after = Number(req.query.after || 0);
  res.json(messages.filter(m => m.id > after));
});

// Envia uma mensagem nova
app.post("/messages", (req, res) => {
  const { author, text } = req.body;
  if (!author || !text) return res.status(400).json({ error: "author e text são obrigatórios" });

  const msg = { id: nextId++, author: String(author).slice(0, 40), text: String(text).slice(0, 300), createdAt: Date.now() };
  messages.push(msg);
  if (messages.length > 200) messages = messages.slice(-200); // limita histórico

  res.status(201).json(msg);
});

app.get("/", (req, res) => res.send("Saracord backend rodando ✅"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
