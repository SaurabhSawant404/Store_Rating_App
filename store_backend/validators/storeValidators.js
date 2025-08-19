import { query } from "express-validator";

export const browseStoresValidator = [
  query("qName").optional().isString(),
  query("qAddress").optional().isString(),
  query("sortBy").optional().isIn(["name","address","avg_rating","ratings_count"]),
  query("order").optional().isIn(["asc","desc"]),
  query("limit").optional().isInt({ min:1, max:100 }),
  query("offset").optional().isInt({ min:0 })
];
