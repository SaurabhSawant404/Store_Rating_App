import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";
import { validate } from "../middleware/validate.js";
import { upsertRatingValidator } from "../validators/ratingValidators.js";
import { putRating } from "../controllers/ratingsController.js";

const r = express.Router();
r.use(verifyToken, requireRole("NORMAL_USER")); 
r.put("/:storeId", validate(upsertRatingValidator), putRating);

export default r;
