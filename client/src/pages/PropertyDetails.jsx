import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPropertyById } from "../services/propertyService";
import { createBooking } from "../services/bookingService";

const PropertyDetails = () => {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);

  // FETCH PROPERTY
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getPropertyById(id);

        // SAFE FIX
        setProperty(res?.data || res);
      } catch (error) {
        console.log("Property Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // BOOK PROPERTY
  const handleBooking = async () => {
    try {
      if (!startDate || !endDate) {
        return alert("Please select start and end date");
      }

      const data = {
        propertyId: id,
        startDate,
        endDate,
      };

      console.log(" Booking Request:", data);

      const res = await createBooking(data);

      console.log(" Booking Success:", res);

      alert(res?.message || "Booking successful!");

      setStartDate("");
      setEndDate("");

    } catch (error) {
      console.log("Booking Error:", error);

      alert(
        error?.message ||
        error?.data?.message ||
        "Booking failed"
      );
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!property) return <div className="p-6">Property not found</div>;

  return (
    <div className="p-6">

      <img
        src={property.image}
        className="w-full h-96 object-cover rounded-lg"
        alt="property"
      />

      <h1 className="text-3xl font-bold mt-4">
        {property.title}
      </h1>

      <p className="text-gray-500 mt-2">
        {property.location}
      </p>

      <p className="text-blue-600 text-xl mt-2">
        ₹ {property.price}
      </p>

      <p className="mt-4">{property.description}</p>

      {/* BOOKING */}
      <div className="mt-6 p-4 border rounded-lg">

        <h2 className="text-xl font-semibold mb-3">
          Book this property
        </h2>

        <div className="flex flex-col md:flex-row gap-3">

          <input
            type="date"
            className="border p-2 rounded"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <input
            type="date"
            className="border p-2 rounded"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          <button
            onClick={handleBooking}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Book Now
          </button>

        </div>

      </div>

    </div>
  );
};

export default PropertyDetails;