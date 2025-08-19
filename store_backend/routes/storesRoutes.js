import express from "express";
import { verifyToken } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { browseStoresValidator } from "../validators/storeValidators.js";
import { getBrowse } from "../controllers/storesController.js";

const r = express.Router();
r.use(verifyToken); 
r.get("/", validate(browseStoresValidator), getBrowse);

export default r;
