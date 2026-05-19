import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { FaHeart, FaMapMarkerAlt, FaTrash } from "react-icons/fa";

import {
  getWishlist,
  removeFromWishlist,
} from "../services/wishlistService";

import Loader from "../components/Loader";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      const res = await getWishlist();

      console.log("Wishlist API:", res);

      setWishlist(res.data || []);

    } catch (error) {
      console.log(error);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      await removeFromWishlist(id);

      setWishlist((prev) =>
        prev.filter((item) => item._id !== id)
      );

    } catch (error) {
      console.log("Remove error:", error);
    }
  };

  if (loading) {
    return <Loader fullScreen text="Loading wishlist..." />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center gap-3 mb-10">
          <FaHeart className="text-red-500 text-3xl" />
          <h1 className="text-4xl font-bold text-gray-800">
            My Wishlist
          </h1>
        </div>

        {/* EMPTY */}
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              Wishlist is Empty
            </h2>

            <Link
              to="/properties"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-2xl"
            >
              Browse Properties
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {wishlist.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-3xl overflow-hidden shadow-md"
              >

                <img
                  src={
                    item.property?.image ||
                    "https://via.placeholder.com/300"
                  }
                  className="w-full h-60 object-cover"
                  alt="property"
                />

                <div className="p-5">

                  <h2 className="text-2xl font-bold text-gray-800">
                    {item.property?.title}
                  </h2>

                  <div className="flex items-center gap-2 text-gray-500 mt-3">
                    <FaMapMarkerAlt />
                    <span>{item.property?.location}</span>
                  </div>

                  <p className="text-blue-600 font-bold text-lg mt-4">
                    ₹ {item.property?.price}
                  </p>

                  <div className="flex gap-3 mt-6">

                    <Link
                      to={`/property/${item.property?._id}`}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-2xl text-center"
                    >
                      View
                    </Link>

                    <button
                      onClick={() => handleRemove(item._id)}
                      className="flex-1 bg-red-500 text-white py-3 rounded-2xl flex items-center justify-center gap-2"
                    >
                      <FaTrash />
                      Remove
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;