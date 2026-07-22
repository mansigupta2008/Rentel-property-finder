import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/Loader";
import {
  getWishlist,
  removeWishlist,
} from "../../services/wishlistService";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const response = await getWishlist();

      // Backend returns wishlist inside data
      setWishlist(response.data || []);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to load wishlist"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveWishlist = async (id) => {
    try {
      const response = await removeWishlist(id);

      alert(
        response.message ||
          "Removed from wishlist"
      );

      fetchWishlist();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <h2 className="text-center text-gray-500">
          Wishlist is Empty
        </h2>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-lg rounded-xl overflow-hidden"
            >
              <img
                src={
                  item.property?.image
                    ? item.property.image.startsWith("http")
                      ? item.property.image
                      : `http://localhost:5000${item.property.image}`
                    : "https://placehold.co/400x250?text=Property"
                }
                alt={item.property?.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-bold">
                  {item.property?.title}
                </h2>

                <p className="text-gray-600 mt-2">
                  📍 {item.property?.location}
                </p>

                <p className="text-blue-600 font-bold mt-2">
                  ₹ {item.property?.price}
                </p>

                <div className="flex gap-3 mt-5">
                  <Link
                    to={`/properties/${item.property?._id}`}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg"
                  >
                    View Details
                  </Link>

                  <button
                    onClick={() =>
                      handleRemoveWishlist(item._id)
                    }
                    className="bg-red-600 hover:bg-red-700 text-white px-4 rounded-lg"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;