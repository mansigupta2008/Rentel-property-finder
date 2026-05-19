import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  FaHome,
  FaClipboardList,
  FaPlus,
} from "react-icons/fa";

import { getProperties } from "../services/propertyService";
import { getBookings } from "../services/bookingService";

import Loader from "../components/Loader";

const Dashboard = () => {
  const [properties, setProperties] = useState([]);

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  // FETCH DATA

  const fetchData = async () => {
  try {
    const propertyRes = await getProperties();

    const bookingRes = await getBookings();

    setProperties(propertyRes.data || []);

    setBookings(bookingRes.data || []);

  } catch (error) {
    console.log(error);

  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchData();
  }, []);

  // LOADER

  if (loading) {
    return (
      <Loader
        fullScreen
        text="Loading dashboard..."
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <h1 className="text-4xl font-bold text-gray-800">
              Dashboard
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your properties and bookings
            </p>

          </div>

          <Link
            to="/add-property"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl flex items-center gap-2"
          >
            <FaPlus />
            Add Property
          </Link>

        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-2 gap-6 mb-10">

          <StatCard
            title="Total Properties"
            value={properties.length}
            icon={<FaHome />}
          />

          <StatCard
            title="Total Bookings"
            value={bookings.length}
            icon={<FaClipboardList />}
          />

        </div>

        {/* PROPERTIES */}

        <div className="bg-white rounded-3xl shadow-md p-6">

          <div className="flex items-center justify-between mb-8">

            <h2 className="text-2xl font-bold text-gray-800">
              My Properties
            </h2>

            <Link
              to="/properties"
              className="text-blue-600 font-semibold"
            >
              View All
            </Link>

          </div>

          {properties.length === 0 ? (

            <div className="text-center py-10 text-gray-500">

              No Properties Found

            </div>

          ) : (

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {properties.slice(0, 6).map((item) => (

                <div
                  key={item._id}
                  className="border rounded-2xl overflow-hidden"
                >

                  <img
                    src={
                      item.image ||
                      "https://via.placeholder.com/300"
                    }
                    alt={item.title}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-4">

                    <h3 className="text-xl font-bold text-gray-800">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 mt-2">
                      {item.location}
                    </p>

                    <p className="text-blue-600 font-bold mt-3">
                      ₹ {item.price}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  );
};

/* STAT CARD */

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white rounded-3xl shadow-md p-6 flex items-center gap-4">

    <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl">
      {icon}
    </div>

    <div>

      <p className="text-gray-500">
        {title}
      </p>

      <h2 className="text-3xl font-bold text-gray-800">
        {value}
      </h2>

    </div>

  </div>
);

export default Dashboard;