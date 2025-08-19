import { pool } from "../config/db.js";

export const createStore = async ({ name, email, address, owner_id }) => {
  console.log(owner_id);
  
  const [r] = await pool.query(
    "INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)",
    [name, email, address ?? null, owner_id]
  );
  return r.insertId;
};

export const listStoresForAdmin = async ({ qName, qAddress, sortSql, limit, offset }) => {
  const where = [];
  const args = [];
  if (qName)    { where.push("s.name LIKE ?");    args.push(`%${qName}%`); }
  if (qAddress) { where.push("s.address LIKE ?"); args.push(`%${qAddress}%`); }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const sql = `
    SELECT s.id, s.name, s.email, s.address, s.owner_id,
           ROUND(COALESCE(AVG(r.rating),0),2) AS avg_rating,
           COUNT(r.id) AS ratings_count
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    ${whereSql}
    GROUP BY s.id
    ${sortSql}
    LIMIT ? OFFSET ?`;
  args.push(Number(limit ?? 10), Number(offset ?? 0));
  const [rows] = await pool.query(sql, args);
  return rows;
};

export const browseStoresWithMyRating = async ({ userId, qName, qAddress, sortSql, limit, offset }) => {
  const where = [];
  const args = [];
  if (qName)    { where.push("s.name LIKE ?");    args.push(`%${qName}%`); }
  if (qAddress) { where.push("s.address LIKE ?"); args.push(`%${qAddress}%`); }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const sql = `
    SELECT s.id, s.name, s.address,
           ROUND(COALESCE(AVG(r.rating),0),2) AS avg_rating,
           COUNT(r.id) AS ratings_count,
           (SELECT rr.rating FROM ratings rr WHERE rr.store_id = s.id AND rr.user_id = ?) AS my_rating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    ${whereSql}
    GROUP BY s.id
    ${sortSql}
    LIMIT ? OFFSET ?`;
  args.unshift(userId);                 // my_rating subquery param
  args.push(Number(limit ?? 10), Number(offset ?? 0));
  const [rows] = await pool.query(sql, args);
  return rows;
};

export const ownerSummary = async (ownerId) => {
  const sql = `
    SELECT ROUND(COALESCE(AVG(r.rating),0),2) AS avg_rating,
           COUNT(r.id) AS ratings_count
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE s.owner_id = ?`;
  const [rows] = await pool.query(sql, [ownerId]);
  return rows[0];
};

export const ownerRaters = async ({ ownerId, limit=10, offset=0 }) => {
  const sql = `
    SELECT u.id AS user_id, u.name, u.email, u.address, r.rating, r.updated_at
    FROM stores s
    JOIN ratings r ON r.store_id = s.id
    JOIN users u   ON u.id = r.user_id
    WHERE s.owner_id = ?
    ORDER BY r.updated_at DESC
    LIMIT ? OFFSET ?`;
  const [rows] = await pool.query(sql, [ownerId, Number(limit), Number(offset)]);
  return rows;
};
