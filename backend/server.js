// backend/server.js
import express from "express";
import cors from "cors";
import { setupDatabase } from "./db/database.js";

import fornecedoresRouter from "./routes/fornecedores.js";
import documentosRouter from "./routes/documentos.js";
import contratosRouter from "./routes/contratos.js";
import servidoresRouter from "./routes/servidores.js";
import secretariasRouter from "./routes/secretarias.js";
import processosRouter from "./routes/processos.js";
import atasRouter from "./routes/atas.js";
import procedimentosRouter from "./routes/procedimentos.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Garante que as tabelas existem quando o servidor inicia
setupDatabase().catch((error) => console.error("Erro ao verificar tabelas no banco de dados:", error));

// Módulos de rotas da API
app.use("/api/fornecedores", fornecedoresRouter);
app.use("/api/documentos", documentosRouter);
app.use("/api/contratos", contratosRouter);
app.use("/api/servidores", servidoresRouter);
app.use("/api/secretarias", secretariasRouter);
app.use("/api/processos", processosRouter);
app.use("/api/atas", atasRouter);
app.use("/api/procedimentos", procedimentosRouter);

app.get("/api/status", (req, res) => {
  res.json({ message: "O backend está rodando perfeitamente com PostgreSQL!" });
});


const UNIQUE_CONSTRAINT_MESSAGES = {
  fornecedores_cpf_cnpj_key: "Já existe um fornecedor cadastrado com este CPF/CNPJ.",
  servidores_registro_funcional_key: "Já existe um servidor cadastrado com este registro funcional.",
  secretarias_nome_secretaria_key: "Já existe uma secretaria cadastrada com este nome.",
  secretarias_sigla_secretaria_key: "Já existe uma secretaria cadastrada com esta sigla.",
};

const POSTGRES_ERRORS = {
  "23505": (err) => ({
    status: 409,
    error:
      UNIQUE_CONSTRAINT_MESSAGES[err.constraint] ||
      "Já existe um registro cadastrado com esses dados.",
  }),
  "23503": (err, req) => ({
    status: 409,
    error:
      req.method === "DELETE"
        ? "Não é possível excluir este registro pois existem outros registros vinculados a ele."
        : "O registro relacionado informado não existe.",
  }),
  "22P02": () => ({
    status: 400,
    error: "Formato de dado inválido na requisição.",
  }),
  "23502": () => ({
    status: 400,
    error: "Campos obrigatórios não foram preenchidos.",
  }),
};

// Central error handler (catches any error thrown in routes or services)
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // Malformed JSON sent in request body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "JSON inválido no corpo da requisição." });
  }

  // Known PostgreSQL error codes
  if (err.code && POSTGRES_ERRORS[err.code]) {
    const { status, error } = POSTGRES_ERRORS[err.code](err, req);
    return res.status(status).json({ error });
  }

  // Expected application errors thrown by services (e.g., 400, 404)
  if (err.status && err.status < 500) {
    return res.status(err.status).json({ error: err.message });
  }

  // Unexpected 5xx errors: log server-side, hide internal details from client
  console.error(err);
  return res.status(500).json({ error: "Erro interno no servidor." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
