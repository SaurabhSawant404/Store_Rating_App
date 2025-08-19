import { createStore, listStoresForAdmin, browseStoresWithMyRating, ownerSummary, ownerRaters } from "../models/storeModel.js";

export const adminCreateStore = async (data) => {
  const id = await createStore(data);
  return id;
};

export const adminListStores = async (params) => listStoresForAdmin(params);

export const browseStores = async (params) => browseStoresWithMyRating(params);

export const ownerGetSummary = async (ownerId) => ownerSummary(ownerId);
export const ownerGetRaters = async (ownerId, limit, offset) => ownerRaters({ ownerId, limit, offset });
