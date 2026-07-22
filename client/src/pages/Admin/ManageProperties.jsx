import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/Loader";
import {
  getAdminProperties,
  deleteAdminProperty,
} from "../../services/propertyService";

const ManageProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);

      const response = await getAdminProperties();

      setProperties(response.properties || []);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to fetch properties"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) return;

    try {
      const response = await deleteAdminProperty(id);

      alert(response.message);

      setProperties((prev) =>
        prev.filter((property) => property._id !== id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Delete Failed"
      );
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Manage Properties
        </h1>

        <Link
          to="/admin/add-property"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Add Property
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="border p-3">Image</th>
              <th className="border p-3">Title</th>
              <th className="border p-3">Location</th>
              <th className="border p-3">Price</th>
              <th className="border p-3">Type</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {properties.length > 0 ? (
              properties.map((property) => (
                <tr
                  key={property._id}
                  className="hover:bg-gray-100"
                >
                  <td className="border p-3">
                    <img
                      src={
                        property.image ||
                        "https://via.placeholder.com/150"
                      }
                      alt={property.title}
                      className="w-24 h-16 object-cover rounded-lg"
                    />
                  </td>

                  <td className="border p-3">
                    {property.title}
                  </td>

                  <td className="border p-3">
                    {property.location}
                  </td>

                  <td className="border p-3">
                    ₹ {property.price}
                  </td>

                  <td className="border p-3">
                    {property.type}
                  </td>

                  <td className="border p-3">
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/edit-property/${property._id}`}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() =>
                          handleDelete(property._id)
                        }
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-6 text-gray-500"
                >
                  No Properties Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProperties;