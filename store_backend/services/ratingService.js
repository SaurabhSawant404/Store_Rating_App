import { upsertRating } from "../models/ratingModel.js";
export const saveRating = async ({ userId, storeId, rating }) => upsertRating({ userId, storeId, rating });
