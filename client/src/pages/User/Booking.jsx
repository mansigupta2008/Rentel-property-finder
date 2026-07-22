import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createBooking } from "../../services/bookingService";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    startDate: "",
    endDate: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBooking((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!booking.startDate || !booking.endDate) {
      alert("Please select both start and end dates.");
      return;
    }

    try {
      setLoading(true);

      const response = await createBooking({
        propertyId: id,
        startDate: booking.startDate,
        endDate: booking.endDate,
      });

      alert(response.message || "Booking created successfully!");

      navigate("/my-bookings");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to create booking."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-lg rounded-lg p-8">
      <h2 className="text-3xl font-bold text-center mb-6">
        Book Property
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-2 font-medium">
            Start Date
          </label>

          <input
            type="date"
            name="startDate"
            value={booking.startDate}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            End Date
          </label>

          <input
            type="date"
            name="endDate"
            value={booking.endDate}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
};

export default Booking;