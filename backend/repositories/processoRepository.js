import { pool } from "../db/database.js";

export async function listarProcessos() {
  const { rows } = await pool.query("SELECT * FROM processos");
  return rows;
}