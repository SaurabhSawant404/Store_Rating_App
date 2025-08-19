import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";
import { validate } from "../middleware/validate.js";
import {
  createUserValidator, createStoreValidator,
  listUsersValidator, listStoresValidator, paramIdValidator
} from "../validators/adminValidators.js";
import {
  getDashboard, postCreateUser, getUsers, getUserById, postCreateStore, getStores
} from "../controllers/adminController.js";

const r = express.Router();
r.use(verifyToken, requireRole("ADMIN"));

r.get("/dashboard", getDashboard);
r.post("/users", validate(createUserValidator), postCreateUser);
r.get("/users", validate(listUsersValidator), getUsers);
r.get("/users/:id", validate(paramIdValidator), getUserById);

r.post("/stores", validate(createStoreValidator), postCreateStore);
r.get("/stores", validate(listStoresValidator), getStores);

export default r;
