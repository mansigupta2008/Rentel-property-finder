import { useEffect, useState } from "react";
import { getProperties } from "../services/propertyService";
import PropertyCard from "../components/PropertyCard";

const Properties = () => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProperties();

        console.log("API RESPONSE:", res);

        setProperties(res.data || []);
      } catch (err) {
        console.log("ERROR:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {properties.length > 0 ? (
        properties.map((item) => (
          <PropertyCard key={item._id} item={item} />
        ))
      ) : (
        <p className="text-center col-span-3">
          No properties found
        </p>
      )}
    </div>
  );
};

export default Properties;