import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";
import { getOwnerRaters, getOwnerSummary } from "../controllers/ownerController.js";

const r = express.Router();
r.use(verifyToken, requireRole("STORE_OWNER"));

r.get("/summary", getOwnerSummary);
r.get("/raters", getOwnerRaters);

export default r;
