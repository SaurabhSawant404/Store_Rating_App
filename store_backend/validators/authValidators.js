import { body } from "express-validator";

const passRule = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export const signupValidator = [
  body("name").isString().isLength({ min:20, max:60 }),
  body("email").isEmail(),
  body("address").optional().isString().isLength({ max:400 }),
  body("password").matches(passRule)
];

export const loginValidator = [
  body("email").isEmail(),
  body("password").notEmpty()
];

export const changePasswordValidator = [
  body("oldPassword").notEmpty(),
  body("newPassword").matches(passRule)
];
