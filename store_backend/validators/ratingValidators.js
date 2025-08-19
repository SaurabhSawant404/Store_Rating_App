import { body, param } from "express-validator";

export const upsertRatingValidator = [
  param("storeId").isInt({ gt:0 }),
  body("rating").isInt({ min:1, max:5 })
];
