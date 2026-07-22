import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropertyCard from "../../components/PropertyCard";
import Loader from "../../components/Loader";
import { getProperties } from "../../services/propertyService";

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await getProperties();
      setProperties(response.data || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Find Your Dream Rental Property
          </h1>

          <p className="text-xl mb-8">
            Browse apartments, villas, houses, and PGs at affordable prices.
          </p>

          <Link
            to="/properties"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Explore Properties
          </Link>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Properties
        </h2>

        {properties.length === 0 ? (
          <p className="text-center text-gray-500">
            No Properties Found
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 6).map((property) => (
              <PropertyCard
                key={property._id}
                property={property}
              />
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to="/properties"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            View All Properties
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;