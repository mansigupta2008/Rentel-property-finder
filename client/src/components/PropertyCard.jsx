import { FaHeart } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";
import { addToWishlist } from "../services/wishlistService";

const PropertyCard = ({ item }) => {
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleWishlist = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const res = await addToWishlist({
        propertyId: item._id,
      });

      console.log("Wishlist response:", res);

      if (res?.success) {
        setLiked(true);
      } else {
        console.log(res?.message);
      }

    } catch (error) {
      console.log("Wishlist error:", error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition relative">

      <button
        onClick={handleWishlist}
        disabled={loading}
        className="absolute top-3 right-3 bg-white p-2 rounded-full shadow"
      >
        <FaHeart color={liked ? "red" : "gray"} />
      </button>

      {/* IMAGE */}
      <img
        src={item.image || "https://via.placeholder.com/400"}
        alt={item.title}
        className="w-full h-48 object-cover"
      />

      {/* CONTENT */}
      <div className="p-4">
        <h2 className="text-xl font-bold">{item.title}</h2>
        <p className="text-gray-500">{item.location}</p>
        <p className="text-blue-600 font-bold">₹ {item.price}</p>

        <Link
          to={`/property/${item._id}`}
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;