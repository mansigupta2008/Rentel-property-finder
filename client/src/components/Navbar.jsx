import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  FaBars,
  FaTimes,
  FaUserCircle,
  FaHeart,
  FaHome,
  FaBuilding,
  FaClipboardList,
  FaPlus,
  FaTachometerAlt,
} from "react-icons/fa";

import { useAuth } from "../context/authContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
      navigate("/login");
    } catch (error) {
      console.log(error.message);
    }
  };

  const isActive = (path) =>
    location.pathname === path
      ? "text-blue-600 font-semibold"
      : "text-gray-700";

  const navLinks = [
    { to: "/", label: "Home", icon: <FaHome /> },

    { to: "/properties", label: "Property", icon: <FaBuilding /> },

    { to: "/booking", label: "Bookings", icon: <FaClipboardList />, auth: true },
    { to: "/add-property", label: "Add Property", icon: <FaPlus />, auth: true },
    { to: "/dashboard", label: "Dashboard", icon: <FaTachometerAlt />, auth: true },
  ];

  if (loading) return null;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="text-3xl font-extrabold text-blue-600">
          RentalHub
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const canAccess = !link.auth || user;

            if (!canAccess) return null;

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-2 hover:text-blue-600 transition ${isActive(link.to)}`}
              >
                {link.icon}
                {link.label}
              </Link>
            );
          })}

          {/* WISHLIST */}
          {user && (
            <Link
              to="/wishlist"
              className={`flex items-center gap-2 hover:text-red-500 ${isActive("/wishlist")}`}
            >
              <FaHeart />
              Wishlist
            </Link>
          )}
        </div>

        {/* AUTH */}
        <div className="hidden lg:flex items-center gap-4">
          {user ? (
            <>
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full">
                <FaUserCircle className="text-xl text-blue-600" />
                <span className="font-semibold">{user.name}</span>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-600">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-xl"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-2xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-4 space-y-4">

          {navLinks.map((link) => {
            const canAccess = !link.auth || user;

            if (!canAccess) return null;

            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 ${isActive(link.to)}`}
              >
                {link.icon}
                {link.label}
              </Link>
            );
          })}

          {/* WISHLIST */}
          {user && (
            <Link
              to="/wishlist"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3"
            >
              <FaHeart />
              Wishlist
            </Link>
          )}

          {/* AUTH */}
          <div className="pt-4 border-t">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full bg-red-500 text-white py-3 rounded-xl"
              >
                Logout
              </button>
            ) : (
              <div className="space-y-3">
                <Link
                  to="/login"
                  className="block text-center border py-2 rounded-xl"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="block text-center bg-blue-600 text-white py-2 rounded-xl"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;