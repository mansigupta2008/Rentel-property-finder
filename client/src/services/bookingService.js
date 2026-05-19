import API from "./api";

// CREATE BOOKING
export const createBooking = async (data) => {
  const res = await API.post("/booking", data);
  return res.data;
};

// GET BOOKINGS (FIXED STRUCTURE)
export const getBookings = async (page = 1, limit = 10) => {
  const res = await API.get(`/booking?page=${page}&limit=${limit}`);
  return res.data; // IMPORTANT: return full response
};

// CANCEL BOOKING
export const cancelBooking = async (id) => {
  const res = await API.delete(`/booking/${id}`);
  return res.data;
};