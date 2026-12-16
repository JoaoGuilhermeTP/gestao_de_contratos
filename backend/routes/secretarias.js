import { Router } from "express";
import * as secretariaService from "../services/secretariaService.js";

const router = Router();

// GET /api/secretarias
router.get("/", async (req, res) => {
  const secretarias = await secretariaService.listarSecretarias();
  res.json(secretarias);
});

// GET /api/secretarias/:id
router.get("/:id", async (req, res) => {
  const secretaria = await secretariaService.buscarSecretariaPorId(req.params.id);
  res.json(secretaria);
});

// POST /api/secretarias
router.post("/", async (req, res) => {
  const novaSecretaria = await secretariaService.criarSecretaria(req.body);
  res.status(201).json(novaSecretaria);
});

// PUT /api/secretarias/:id
router.put("/:id", async (req, res) => {
  const secretariaAtualizada = await secretariaService.atualizarSecretaria(req.params.id, req.body);
  res.json(secretariaAtualizada);
});

// DELETE /api/secretarias/:id
router.delete("/:id", async (req, res) => {
  await secretariaService.deletarSecretaria(req.params.id);
  res.status(204).send();
});

export default router;