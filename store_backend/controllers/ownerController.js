import { ownerGetRaters, ownerGetSummary } from "../services/storeService.js";

export const getOwnerSummary = async (req, res) => {
  const data = await ownerGetSummary(req.user.id);
  res.json({ success:true, data });
};

export const getOwnerRaters = async (req, res) => {
  const { limit=10, offset=0 } = req.query;
  const data = await ownerGetRaters(req.user.id, limit, offset);
  res.json({ success:true, data });
};
