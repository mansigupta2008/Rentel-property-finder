import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Loader from "../../components/Loader";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    totalBookings: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `${API_URL}/admin/dashboard`,
        {
          withCredentials: true,
        }
      );

      setStats(data.dashboard);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      color: "bg-blue-600",
    },
    {
      title: "Total Properties",
      value: stats.totalProperties,
      color: "bg-green-600",
    },
    {
      title: "Total Bookings",
      value: stats.totalBookings,
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`${card.color} text-white rounded-lg shadow-lg p-6`}
          >
            <h2 className="text-xl font-semibold">
              {card.title}
            </h2>

            <p className="text-4xl font-bold mt-4">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-10 bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/admin/add-property"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            Add Property
          </Link>

          <Link
            to="/admin/users"
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
          >
            Manage Users
          </Link>

          <Link
            to="/admin/properties"
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg"
          >
            Manage Properties
          </Link>

          <Link
            to="/admin/bookings"
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
          >
            Manage Bookings
          </Link>

          <Link
            to="/admin/reviews"
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-3 rounded-lg"
          >
            Manage Reviews
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;