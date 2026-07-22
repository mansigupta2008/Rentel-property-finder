import { Link } from "react-router-dom";
import { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { addWishlist } from "../services/wishlistService";

const fallbackImages = [
  "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
];

const PropertyCard = ({ property }) => {
  const [loading, setLoading] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const randomImage =
    fallbackImages[
      property._id
        ? property._id.charCodeAt(0) % fallbackImages.length
        : 0
    ];

  const imageUrl = property.image
    ? property.image.startsWith("http")
      ? property.image
      : `http://localhost:5000${property.image}`
    : randomImage;

  const handleWishlist = async () => {
    try {
      setLoading(true);

      const response = await addWishlist(property._id);

      setIsWishlisted(true);

      alert(response.message || "Added to Wishlist");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to add to wishlist"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 relative">
      <button
        onClick={handleWishlist}
        disabled={loading}
        className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-red-50 transition"
      >
        {isWishlisted ? (
          <FaHeart className="text-red-500 text-xl" />
        ) : (
          <FaRegHeart className="text-gray-500 text-xl" />
        )}
      </button>

      <img
        src={imageUrl}
        alt={property.title}
        className="w-full h-56 object-cover"
        onError={(e) => {
          e.target.src = randomImage;
        }}
      />

      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800">
          {property.title}
        </h2>

        <p className="text-gray-500 mt-2">
          📍 {property.location}
        </p>

        <p className="text-blue-600 font-bold text-lg mt-2">
          ₹ {property.price} / month
        </p>

        <p className="text-gray-600 mt-3">
          🏠 {property.propertyType}
        </p>

        <p className="text-gray-600 mt-3 line-clamp-2">
          {property.description}
        </p>

        <Link
          to={`/properties/${property._id}`}
          className="block mt-5 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;