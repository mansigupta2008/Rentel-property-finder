import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaPhone,
  FaHeart,
  FaSearch,
  FaSignInAlt,
} from "react-icons/fa";

import heroImg from "../assets/images/heroImg.jpg";

import { getProperties } from "../services/propertyService";

import PropertyCard from "../components/PropertyCard";
import Loader from "../components/Loader";

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH PROPERTIES
  const fetchProperties = async () => {
    try {
      const res = await getProperties();

      const data = res?.data?.data || res?.data || [];

      setProperties(data);

    } catch (error) {
      console.log("Error:", error);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const featuredProperties = properties.slice(0, 6);

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="relative min-h-screen">

        <img
          src={heroImg}
          alt="Rental Homes"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 flex items-center min-h-screen">

          <div className="max-w-7xl mx-auto px-6 w-full">

            <div className="max-w-3xl text-white">

              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Find Your
                <span className="text-blue-400">
                  {" "}Dream Home
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-300 leading-relaxed">
                Explore apartments, villas, and luxury rental properties
                in your favorite locations.
              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to="/properties"
                  className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-2xl flex items-center gap-3 font-semibold transition"
                >
                  Explore Properties
                  <FaArrowRight />
                </Link>

                <Link
                  to="/login"
                  className="bg-white/10 border border-white/20 hover:bg-white/20 px-7 py-4 rounded-2xl flex items-center gap-3 font-semibold transition"
                >
                  <FaSignInAlt />
                  Login
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          <Link to="/properties">
            <Feature
              icon={<FaArrowRight />}
              title="Easy Booking"
              desc="Book rental properties quickly and easily."
            />
          </Link>

          <Link to="/wishlist">
            <Feature
              icon={<FaHeart />}
              title="Wishlist"
              desc="Save your favorite properties anytime."
            />
          </Link>

          <Link to="/contact">
            <Feature
              icon={<FaPhone />}
              title="Contact"
              desc="Connect directly with property owners."
            />
          </Link>

        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="flex items-center justify-between mb-12">

          <div>
            <h2 className="text-4xl font-bold text-gray-800">
              Featured Properties
            </h2>
            <p className="text-gray-500 mt-2">
              Discover our latest rental homes
            </p>
          </div>

          <Link
            to="/properties"
            className="text-blue-600 font-semibold flex items-center gap-2"
          >
            View All
            <FaArrowRight />
          </Link>

        </div>

        {loading ? (
          <Loader text="Loading properties..." />
        ) : featuredProperties.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md py-20 text-center">
            <h3 className="text-2xl font-semibold text-gray-700">
              No Properties Found
            </h3>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((item) => (
              <PropertyCard key={item._id} item={item} />
            ))}
          </div>
        )}

      </section>

    </div>
  );
};

// FEATURE COMPONENT (UNCHANGED UI)
const Feature = ({ icon, title, desc }) => (
  <div className="bg-white rounded-3xl p-10 shadow-md text-center hover:shadow-2xl transition">

    <div className="w-20 h-20 mx-auto rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-3xl mb-6">
      {icon}
    </div>

    <h3 className="text-2xl font-bold text-gray-800 mb-4">
      {title}
    </h3>

    <p className="text-gray-500">
      {desc}
    </p>

  </div>
);

export default Home;