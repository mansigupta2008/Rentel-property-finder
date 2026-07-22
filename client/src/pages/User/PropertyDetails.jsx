import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../../components/Loader";

import { getPropertyById } from "../../services/propertyService";
import { addWishlist } from "../../services/wishlistService";

const PropertyDetails = () => {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await getPropertyById(id);
      setProperty(response.data);
    } catch (error) {
      console.error(error);
      setProperty(null);
    } finally {
      setLoading(false);
    }
  };

  const handleWishlist = async () => {
    try {
      const response = await addWishlist(property._id);
      alert(response.message);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to add to wishlist"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!property) {
    return (
      <h2 className="text-center mt-10 text-2xl font-semibold">
        Property Not Found
      </h2>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={
            property.image ||
            "https://via.placeholder.com/600x400?text=No+Image"
          }
          alt={property.title}
          className="w-full h-96 object-cover rounded-lg"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {property.title}
          </h1>

          <p className="text-gray-600 text-lg">
            📍 {property.location}
          </p>

          <h2 className="text-blue-600 text-3xl font-bold mt-4">
            ₹ {property.price} / month
          </h2>

          <div className="flex gap-8 mt-5 text-lg">
            <p>🛏 {property.bedrooms} Bedrooms</p>
            <p>🛁 {property.bathrooms} Bathrooms</p>
          </div>

          <p className="mt-6 text-gray-700 leading-7">
            {property.description}
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to={`/booking/${property._id}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Book Now
            </Link>

            <button
              onClick={handleWishlist}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg"
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;