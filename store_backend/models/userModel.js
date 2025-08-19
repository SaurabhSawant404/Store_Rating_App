import { pool } from "../config/db.js";

export const findByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

export const createUser = async ({ name, email, passwordHash, address, role }) => {
  console.log(role);

  const [r] = await pool.query(
    "INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)",
    [name, email, passwordHash, address ?? null, role ?? "NORMAL_USER"]
  );
  return r.insertId;
};

export const getUsers = async ({ qName, qEmail, qAddress, role, sortSql, limit, offset }) => {
  const where = [];
  const args = [];
  if (qName) { where.push("u.name LIKE ?"); args.push(`%${qName}%`); }
  if (qEmail) { where.push("u.email LIKE ?"); args.push(`%${qEmail}%`); }
  if (qAddress) { where.push("u.address LIKE ?"); args.push(`%${qAddress}%`); }
  if (role) { where.push("u.role = ?"); args.push(role); }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const sql = `
    SELECT u.id, u.name, u.email, u.address, u.role, u.created_at
    FROM users u
    ${whereSql}
    ${sortSql}
    LIMIT ? OFFSET ?`;
  args.push(Number(limit ?? 10), Number(offset ?? 0));
  const [rows] = await pool.query(sql, args);
  return rows;
};

export const getUserByIdWithOwnerRating = async (id) => {
  const sql = `
    SELECT u.id, u.name, u.email, u.address, u.role, u.created_at,
      CASE WHEN u.role='STORE_OWNER' THEN (
        SELECT AVG(r.rating) FROM ratings r
        JOIN stores s ON s.id = r.store_id
        WHERE s.owner_id = u.id
      ) ELSE NULL END AS owner_avg_rating
    FROM users u
    WHERE u.id = ?`;
  const [rows] = await pool.query(sql, [id]);
  return rows[0];
};
