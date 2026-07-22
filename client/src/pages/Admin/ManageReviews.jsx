import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import {
  getAllReviews,
  deleteReview,
} from "../../services/reviewService";

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);

      const response = await getAllReviews();

      setReviews(response.reviews || response.data || []);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to fetch reviews"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    try {
      await deleteReview(id);

      setReviews((prev) =>
        prev.filter((review) => review._id !== id)
      );

      alert("Review deleted successfully");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Manage Reviews
      </h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="border p-3">User</th>
              <th className="border p-3">Property</th>
              <th className="border p-3">Rating</th>
              <th className="border p-3">Comment</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <tr
                  key={review._id}
                  className="hover:bg-gray-100"
                >
                  <td className="border p-3">
                    {review.user?.name || "Deleted User"}
                  </td>

                  <td className="border p-3">
                    {review.property?.title ||
                      "Deleted Property"}
                  </td>

                  <td className="border p-3">
                    ⭐ {review.rating}/5
                  </td>

                  <td className="border p-3">
                    {review.comment}
                  </td>

                  <td className="border p-3">
                    <button
                      onClick={() =>
                        handleDeleteReview(review._id)
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-6 text-gray-500"
                >
                  No Reviews Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageReviews;