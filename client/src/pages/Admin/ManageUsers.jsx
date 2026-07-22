import { useEffect, useState } from "react";
import Loader from "../../components/Loader";
import api from "../../services/api";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/users");

      setUsers(response.data.users || []);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to fetch users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete User
  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await api.delete(`/admin/users/${id}`);

      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== id)
      );

      alert(
        response.data.message ||
          "User deleted successfully"
      );
    } catch (error) {
      console.error(error);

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
        Manage Users
      </h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Role</th>
              <th className="p-3 border">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-100"
                >
                  <td className="border p-3">
                    {user.name}
                  </td>

                  <td className="border p-3">
                    {user.email}
                  </td>

                  <td className="border p-3">
                    <span
                      className={`px-3 py-1 rounded text-white ${
                        user.role === "admin"
                          ? "bg-red-600"
                          : "bg-green-600"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="border p-3">
                    <button
                      onClick={() =>
                        handleDeleteUser(user._id)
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
                  colSpan="4"
                  className="text-center p-6 text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;