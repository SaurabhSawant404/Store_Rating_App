export const buildSort = (sortBy, order, whitelist) => {
  const col = whitelist.includes(sortBy) ? sortBy : whitelist[0];
  const dir = order === "desc" ? "DESC" : "ASC";
  return `ORDER BY ${col} ${dir}`;
};

export const paged = (limit=10, offset=0) => `LIMIT ${Number(limit)} OFFSET ${Number(offset)}`;
