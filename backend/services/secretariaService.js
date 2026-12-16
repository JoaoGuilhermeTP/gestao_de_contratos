import * as secretariaRepository from "../repositories/secretariaRepository.js";
import { buscarServidorPorId } from "../services/servidorService.js";

export async function listarSecretarias() {
  return secretariaRepository.findAll();
};

function createError(status, message) {
  const error = new Error(message);
  error.status = status;
  console.log(error);
  return error;
};

function validateId(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    throw createError(400, "ID de secretaria inválido.");
  }

  return numericId;
}

async function validateAndNormalizeSecretaria(dados) {
  const { nome_secretaria, sigla_secretaria, secretario_titular_id } = dados;

  const nomeLimpo = String(nome_secretaria || "").trim();
  if (!nomeLimpo) {
    throw createError(400, "O nome da secretaria é obrigatório.");
  }

  const siglaLimpa = String(sigla_secretaria || "").trim();
  if (!siglaLimpa) {
    throw createError(400, "A sigla da secretaria é obrigatória.");
  }

  const secretarioIdValido = validateId(secretario_titular_id);
  await buscarServidorPorId(secretarioIdValido);

  return {
    nome_secretaria: nomeLimpo,
    sigla_secretaria: siglaLimpa,
    secretario_titular_id: secretarioIdValido,
  };
}

export async function buscarSecretariaPorId(id) {
  const secretariaId = validateId(id);
  const secretaria = await secretariaRepository.findById(secretariaId);

  if (!secretaria) {
    throw createError(404, "Secretaria não encontrada.");
  }

  return secretaria;
}

export async function criarSecretaria(dados) {
  const dadosValidados = await validateAndNormalizeSecretaria(dados);
  return await secretariaRepository.create(dadosValidados);
}

export async function atualizarSecretaria(id, dados) {
  const secretariaId = validateId(id);
  const dadosValidados = await validateAndNormalizeSecretaria(dados);

  const secretariaAtualizada = await secretariaRepository.update(secretariaId, dadosValidados);

  if (!secretariaAtualizada) {
    throw createError(404, "Secretaria não encontrada.");
  }

  return secretariaAtualizada;
}

export async function deletarSecretaria(id) {
  const secretariaId = validateId(id);
  const deletado = await secretariaRepository.remove(secretariaId);

  if (!deletado) {
    throw createError(404, "Secretaria não encontrada.");
  }
  return deletado;
}