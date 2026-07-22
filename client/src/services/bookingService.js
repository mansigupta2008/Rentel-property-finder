import api from "./api";

// Create Booking
export const createBooking = async (bookingData) => {
  const res = await api.post("/bookings", bookingData);
  return res.data;
};

// Get My Bookings
export const getMyBookings = async () => {
  const res = await api.get("/bookings");
  return res.data;
};

// Cancel Booking
export const cancelBooking = async (id) => {
  const res = await api.delete(`/bookings/${id}`);
  return res.data;
};

// Admin - Get All Bookings
export const getAllBookings = async () => {
  const res = await api.get("/bookings/admin");
  return res.data;
};

// Admin - Update Booking Status
export const updateBookingStatus = async (id, status) => {
  const res = api.put(`/bookings/admin/${id}`, {
    status,
  });
  return res.data;
};