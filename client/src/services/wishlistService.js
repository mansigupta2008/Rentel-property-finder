import API from "./api";

export const addToWishlist = async (data) => {
  const res = await API.post("/wishlist", data);
  return res.data;
};

export const getWishlist = async () => {
  const res = await API.get("/wishlist");
  return res.data;
};

export const removeFromWishlist = async (id) => {
  const res = await API.delete(`/wishlist/${id}`);
  return res.data;
};