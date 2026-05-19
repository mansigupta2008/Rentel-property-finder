import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaHome,
  FaMapMarkerAlt,
  FaRupeeSign,
} from "react-icons/fa";

import { addProperty } from "../services/propertyService";

const AddProperty = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    location: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  // HANDLE INPUT

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT FORM

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await addProperty(formData);

      alert("Property Added Successfully");

      navigate("/properties");

    } catch (error) {
      console.log(error);

      alert("Failed to add property");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-md p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Add Property
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* TITLE */}

          <div>

            <label className="block mb-2 font-semibold">
              Property Title
            </label>

            <div className="flex items-center border rounded-2xl overflow-hidden">

              <span className="px-4 text-gray-400">
                <FaHome />
              </span>

              <input
                type="text"
                name="title"
                placeholder="Luxury Apartment"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />

            </div>

          </div>

          {/* PRICE */}

          <div>

            <label className="block mb-2 font-semibold">
              Price
            </label>

            <div className="flex items-center border rounded-2xl overflow-hidden">

              <span className="px-4 text-gray-400">
                <FaRupeeSign />
              </span>

              <input
                type="number"
                name="price"
                placeholder="25000"
                value={formData.price}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />

            </div>

          </div>

          {/* LOCATION */}

          <div>

            <label className="block mb-2 font-semibold">
              Location
            </label>

            <div className="flex items-center border rounded-2xl overflow-hidden">

              <span className="px-4 text-gray-400">
                <FaMapMarkerAlt />
              </span>

              <input
                type="text"
                name="location"
                placeholder="Mumbai"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />

            </div>

          </div>

          {/* IMAGE */}

          <div>

            <label className="block mb-2 font-semibold">
              Image URL
            </label>

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              className="w-full border rounded-2xl p-3 outline-none"
            />

          </div>

          {/* DESCRIPTION */}

          <div>

            <label className="block mb-2 font-semibold">
              Description
            </label>

            <textarea
              name="description"
              rows="4"
              placeholder="Property description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border rounded-2xl p-3 outline-none resize-none"
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold"
          >
            {loading
              ? "Adding..."
              : "Add Property"}
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddProperty;