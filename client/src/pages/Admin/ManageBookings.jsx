import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import {
  getAllBookings,
  updateBookingStatus,
} from "../../services/bookingService";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const response = await getAllBookings();

      setBookings(response.bookings || []);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to fetch bookings"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const response = await updateBookingStatus(id, status);

      alert(response.message);

      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === id
            ? { ...booking, status }
            : booking
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Update Failed"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Manage Bookings
      </h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="border p-3">User</th>
              <th className="border p-3">Property</th>
              <th className="border p-3">Start Date</th>
              <th className="border p-3">End Date</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr
                  key={booking._id}
                  className="hover:bg-gray-100"
                >
                  <td className="border p-3">
                    {booking.user?.name || "Deleted User"}
                  </td>

                  <td className="border p-3">
                    {booking.property?.title || "Deleted Property"}
                  </td>

                  <td className="border p-3">
                    {new Date(
                      booking.startDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="border p-3">
                    {new Date(
                      booking.endDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="border p-3">
                    <span
                      className={`px-3 py-1 rounded text-white ${
                        booking.status === "Confirmed"
                          ? "bg-green-600"
                          : booking.status === "Cancelled"
                          ? "bg-red-600"
                          : "bg-yellow-500"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="border p-3">
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        handleUpdateStatus(
                          booking._id,
                          e.target.value
                        )
                      }
                      className="border rounded-lg p-2"
                    >
                      <option value="Pending">
                        Pending
                      </option>
                      <option value="Confirmed">
                        Confirmed
                      </option>
                      <option value="Cancelled">
                        Cancelled
                      </option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-6 text-gray-500"
                >
                  No Bookings Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;