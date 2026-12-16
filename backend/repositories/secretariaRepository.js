import { pool } from "../db/database.js";

// Encontrar todas as secretarias
export async function findAll() {
  const { rows } = await pool.query(
    "SELECT * FROM secretarias ORDER BY id ASC"
  );
  return rows;
};

// Encontrar secretaria pelo id
export async function findById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM secretarias WHERE id = $1",
    [id]
  );
  return rows[0] || null;
};

// Criar secretaria
export async function create({nome_secretaria, sigla_secretaria, secretario_titular_id}) {
  const { rows } = await pool.query(
    `
    INSERT INTO secretarias (
      nome_secretaria, sigla_secretaria, secretario_titular_id
    ) VALUES ($1, $2, $3)
    RETURNING *
    `,
    [nome_secretaria, sigla_secretaria, secretario_titular_id]
  );
  return rows[0];
};

// Atualizar secretaria
export async function update(id,{nome_secretaria, sigla_secretaria, secretario_titular_id}) {
  const { rows } = await pool.query(
    `
    UPDATE secretarias
    SET nome_secretaria = $1,
        sigla_secretaria = $2,
        secretario_titular_id = $3,
        atualizado_em = CURRENT_TIMESTAMP
    WHERE id = $4
    RETURNING *
    `,
    [nome_secretaria, sigla_secretaria, secretario_titular_id, id]
  );
  return rows[0] || null;
};

// Deletar secretaria
export async function remove(id) {
  const { rowCount } = await pool.query(
    "DELETE FROM secretarias WHERE id = $1",
    [id]
  );

  return rowCount > 0;
}