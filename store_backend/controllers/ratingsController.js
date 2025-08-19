import { saveRating } from "../services/ratingService.js";

export const putRating = async (req, res) => {
  const storeId = Number(req.params.storeId);
  const rating = Number(req.body.rating);
  console.log(req.user.id, storeId, rating );
  
  await saveRating({ userId: req.user.id, storeId, rating });
  res.status(204).end();
};
