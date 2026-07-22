import api from "./api";

// ===============================
// Get Reviews of a Property
// ===============================
export const getReviews = async (propertyId) => {
  const res = await api.get(`/reviews/property/${propertyId}`);
  return res.data;
};

// ===============================
// Get All Reviews (Admin)
// ===============================
export const getAllReviews = async () => {
  const res = await api.get("/admin/reviews");
  return res.data;
};

// ===============================
// Add Review
// ===============================
export const addReview = async (reviewData) => {
  const res = await api.post("/reviews", reviewData);
  return res.data;
};

// ===============================
// Delete Review
// ===============================
export const deleteReview = async (reviewId) => {
  const res = await api.delete(`/reviews/${reviewId}`);
  return res.data;
};