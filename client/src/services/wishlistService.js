import api from "./api";

// Add Property to Wishlist
export const addWishlist = async (propertyId) => {
  const res = await api.post("/wishlist", {
    propertyId,
  });

  return res.data;
};

// Get Logged-in User Wishlist
export const getWishlist = async () => {
  const res = await api.get("/wishlist");

  return res.data;
};

// Remove Wishlist Item
export const removeWishlist = async (wishlistId) => {
  const res = await api.delete(`/wishlist/${wishlistId}`);

  return res.data;
};