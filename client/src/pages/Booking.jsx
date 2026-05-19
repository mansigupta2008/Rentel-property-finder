import { useEffect, useState } from "react";
import { getBookings, cancelBooking } from "../services/bookingService";
import Loader from "../components/Loader";

const Booking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await getBookings();

      console.log("BOOKINGS API:", res);

      const data = res?.data || []; // backend sends: { success, data }

      setBookings(data);
    } catch (error) {
      console.log(error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id);

      setBookings((prev) =>
        prev.map((b) =>
          b._id === id ? { ...b, status: "cancelled" } : b
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Loader fullScreen text="Loading bookings..." />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-10">
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-2xl shadow">
            <h2 className="text-xl font-semibold">
              No Bookings Found
            </h2>
          </div>
        ) : (
          <div className="space-y-6">

            {bookings.map((booking) => (
              <div key={booking._id} className="bg-white p-6 rounded-2xl shadow flex justify-between">

                <div>
                  <h2 className="text-xl font-bold">
                    {booking.property?.title || "Property not available"}
                  </h2>

                  <p className="text-gray-500">
                    {booking.property?.location || "Location not available"}
                  </p>

                  <p>From: {new Date(booking.startDate).toDateString()}</p>
                  <p>To: {new Date(booking.endDate).toDateString()}</p>

                  <p className="text-blue-600 font-bold mt-2">
                    ₹ {booking.totalPrice}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold">{booking.status}</p>

                  {booking.status !== "cancelled" && (
                    <button
                      onClick={() => handleCancel(booking._id)}
                      className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
                    >
                      Cancel
                    </button>
                  )}
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Booking;