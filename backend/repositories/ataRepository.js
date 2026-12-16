import { pool } from "../db/database.js";

// Buscar todas as atas
export async function findAll() {
  const { rows } = await pool.query("SELECT * FROM atas_registro_precos ORDER BY data_assinatura ASC");
  return rows;
}

// Buscar uma ata por ID
export async function findById(id) {
  const { rows } = await pool.query("SELECT * FROM atas_registro_precos WHERE id = $1", [id]);
  return rows[0] || null;
}

// Adicionar uma ata
export async function create({numero, ano, objeto, fornecedor_id, procedimento_id, data_assinatura, data_validade, status}) {
  const {rows} = await pool.query(
    `
    INSERT INTO atas_registro_precos (
      numero, ano, objeto, fornecedor_id, procedimento_id, data_assinatura, data_validade, status
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
    `, [numero, ano, objeto, fornecedor_id, procedimento_id, data_assinatura, data_validade, status]
  )
}