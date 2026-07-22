import { useEffect, useState } from "react";
import {
  getMyBookings,
  cancelBooking,
} from "../../services/bookingService";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const response = await getMyBookings();

      setBookings(response.data || []);
    } catch (error) {
      console.error("Fetch bookings error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to load bookings"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const response = await cancelBooking(id);

      alert(
        response.message ||
          "Booking cancelled successfully"
      );

      fetchBookings();
    } catch (error) {
      console.error("Cancel booking error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to cancel booking"
      );
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-xl">
        Loading bookings...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          No bookings found.
        </div>
      ) : (
        <div className="grid gap-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="border rounded-xl shadow-md p-5 bg-white"
            >
              {booking.property?.image && (
                <img
                  src={booking.property.image}
                  alt={booking.property?.title}
                  className="w-full h-64 object-contain bg-gray-100 rounded-lg mb-4"
                />
              )}

              <h2 className="text-xl font-semibold">
                {booking.property?.title || "Property"}
              </h2>

              <p className="mt-2">
                <strong>Location:</strong>{" "}
                {booking.property?.location || "N/A"}
              </p>

              <p>
                <strong>Price:</strong> ₹
                {booking.property?.price || 0}
              </p>

              <p>
                <strong>Check In:</strong>{" "}
                {new Date(
                  booking.startDate
                ).toLocaleDateString()}
              </p>

              <p>
                <strong>Check Out:</strong>{" "}
                {new Date(
                  booking.endDate
                ).toLocaleDateString()}
              </p>

              <p>
                <strong>Total Price:</strong> ₹
                {booking.totalPrice}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`font-semibold capitalize ${
                    booking.status === "confirmed"
                      ? "text-green-600"
                      : booking.status === "cancelled"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {booking.status}
                </span>
              </p>

              {booking.status !== "cancelled" && (
                <button
                  onClick={() =>
                    handleCancelBooking(booking._id)
                  }
                  className="mt-5 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;