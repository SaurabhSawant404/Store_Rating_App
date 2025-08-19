import { pool } from "../config/db.js";

export const upsertRating = async ({ userId, storeId, rating }) => {
  const sql = `
    INSERT INTO ratings (user_id, store_id, rating)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = CURRENT_TIMESTAMP`;
  await pool.query(sql, [userId, storeId, rating]);
};
