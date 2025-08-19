import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findByEmail, getUsers, getUserByIdWithOwnerRating } from "../models/userModel.js";

export const signupNormal = async ({ name, email, address, password, role }) => {
  const exists = await findByEmail(email);
  if (exists) throw new Error("Email already registered");
  const passwordHash = await bcrypt.hash(password, 10);
  const id = await createUser({ name, email, passwordHash, address, role });
  return { id, name, email, role };
};

export const login = async ({ email, password }) => {
  const user = await findByEmail(email);
  if (!user) throw new Error("Invalid credentials");

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new Error("Invalid credentials");

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  console.log(user.role);
  
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    accessToken,
    refreshToken
  };
};

export const changePassword = async ({ userId, oldPassword, newPassword }) => {
  const user = await findByEmailOrId(userId);
  if (!user) throw new Error("User not found");
  const ok = await bcrypt.compare(oldPassword, user.password);
  if (!ok) throw new Error("Old password incorrect");
  const hash = await bcrypt.hash(newPassword, 10);
  await updatePassword(userId, hash);
};

import { pool } from "../config/db.js";
import { generateAccessToken, generateRefreshToken } from "../utils/tokens.js";
const findByEmailOrId = async (id) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};
const updatePassword = async (id, passwordHash) => {
  await pool.query("UPDATE users SET password=? WHERE id=?", [passwordHash, id]);
};

export const adminCreateUser = async (data) => {
  const exists = await findByEmail(data.email);
  if (exists) throw new Error("Email already registered");
  const passwordHash = await bcrypt.hash(data.password, 10);
  const id = await createUser({ ...data, passwordHash });
  return id;
};

export const adminListUsers = async (params) => getUsers(params);
export const adminGetUser = async (id) => getUserByIdWithOwnerRating(id);
