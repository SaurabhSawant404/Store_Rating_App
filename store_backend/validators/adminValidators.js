import { body, query, param } from "express-validator";

export const createUserValidator = [
  body("name").isString().isLength({ min:20, max:60 }),
  body("email").isEmail(),
  body("address").optional().isString().isLength({ max:400 }),
  body("password").isString().matches(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/),
  body("role").isIn(["ADMIN","NORMAL_USER","STORE_OWNER"])
];

export const createStoreValidator = [
  body("name").isString().isLength({ min:1, max:100 }),
  body("email").isEmail(),
  body("address").optional().isString().isLength({ max:400 }),
  body("owner_id").isInt({ gt:0 })
];

export const listUsersValidator = [
  query("qName").optional().isString(),
  query("qEmail").optional().isString(),
  query("qAddress").optional().isString(),
  query("role").optional().isIn(["ADMIN","NORMAL_USER","STORE_OWNER"]),
  query("sortBy").optional().isIn(["name","email","address","role","created_at"]),
  query("order").optional().isIn(["asc","desc"]),
  query("limit").optional().isInt({ min:1, max:100 }),
  query("offset").optional().isInt({ min:0 })
];

export const listStoresValidator = [
  query("qName").optional().isString(),
  query("qAddress").optional().isString(),
  query("sortBy").optional().isIn(["name","email","address","avg_rating","ratings_count"]),
  query("order").optional().isIn(["asc","desc"]),
  query("limit").optional().isInt({ min:1, max:100 }),
  query("offset").optional().isInt({ min:0 })
];

export const paramIdValidator = [ param("id").isInt({ gt:0 }) ];
