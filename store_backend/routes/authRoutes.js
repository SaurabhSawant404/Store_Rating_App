import express from "express";
import { validate } from "../middleware/validate.js";
import { signupValidator, loginValidator, changePasswordValidator } from "../validators/authValidators.js";
import { verifyToken } from "../middleware/auth.js";
import { getBrowse } from "../controllers/storesController.js";
import { postSignup, postLogin, postRefresh, postLogout} from "../controllers/authController.js";
import { postChangePassword } from "../controllers/authController.js"; 
import { browseStoresValidator } from "../validators/storeValidators.js";

const r = express.Router();

r.post("/signup", validate(signupValidator), postSignup);
r.post("/login", validate(loginValidator), postLogin);

r.post("/refresh", postRefresh);
r.post("/logout", postLogout);

r.post("/change-password", verifyToken, validate(changePasswordValidator), postChangePassword);

// r.get("/stores", validate(browseStoresValidator), getBrowse);

export default r;
