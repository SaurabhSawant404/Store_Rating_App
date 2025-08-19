import { pool } from "../config/db.js";
import { adminCreateUser, adminListUsers, adminGetUser } from "../services/userService.js";
import { adminCreateStore, adminListStores } from "../services/storeService.js";

export const getDashboard = async (_req, res) => {
  const sql = `
    SELECT (SELECT COUNT(*) FROM users) AS users,
           (SELECT COUNT(*) FROM stores) AS stores,
           (SELECT COUNT(*) FROM ratings) AS ratings`;
  const [rows] = await pool.query(sql);
  res.json({ success: true, data: rows[0] });
};

export const postCreateUser = async (req, res) => {
  try {
    const id = await adminCreateUser(req.body);
    res.status(201).json({ success: true, id });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};

export const getUsers = async (req, res) => {
  console.log(req.query);

  const { qName, qEmail, qAddress, role, sortBy = "name", order = "asc", limit = 10, offset = 0 } = req.query;
  const whitelist = ["name", "email", "address", "role", "created_at"];
  const { buildSort } = await import("../utils/buildQuery.js");
  const sortSql = buildSort(sortBy, order, whitelist);
  const rows = await adminListUsers({ qName, qEmail, qAddress, role, sortSql, limit, offset });
  res.json({ success: true, data: rows });
};

export const getUserById = async (req, res) => {
  const id = Number(req.params.id);
  const row = await adminGetUser(id);
  if (!row) return res.status(404).json({ success: false, message: "Not found" });
  res.json({ success: true, data: row });
};

export const postCreateStore = async (req, res) => {
  try {
    console.log(req.body);
    const id = await adminCreateStore(req.body);

    res.status(201).json({ success: true, id });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};

export const getStores = async (req, res) => {
  const { qName, qAddress, sortBy = "name", order = "asc", limit = 10, offset = 0 } = req.query;
  const whitelist = ["name", "email", "address", "avg_rating", "ratings_count"];
  const { buildSort } = await import("../utils/buildQuery.js");
  const sortSql = buildSort(sortBy, order, whitelist);
  const rows = await adminListStores({ qName, qAddress, sortSql, limit, offset });
  res.json({ success: true, data: rows });
};
