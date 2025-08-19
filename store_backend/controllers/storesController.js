import { browseStores } from "../services/storeService.js";

export const getBrowse = async (req, res) => {
  const { qName, qAddress, sortBy="name", order="asc", limit=10, offset=0 } = req.query;
  const whitelist = ["name","address","avg_rating","ratings_count"];
  const { buildSort } = await import("../utils/buildQuery.js");
  const sortSql = buildSort(sortBy, order, whitelist);
  const rows = await browseStores({ userId: req.user.id, qName, qAddress, sortSql, limit, offset });
  res.json({ success:true, data: rows });
};
