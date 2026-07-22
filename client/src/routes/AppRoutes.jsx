import { Routes, Route } from "react-router-dom";

// Components
import ProtectedRoute from "../components/ProtectedRoute";
import AdminRoute from "../components/AdminRoute";

// User Pages
import Home from "../pages/User/Home";
import Properties from "../pages/User/Properties";
import PropertyDetails from "../pages/User/PropertyDetails";
import Booking from "../pages/User/Booking";
import Wishlist from "../pages/User/Wishlist";
import Profile from "../pages/User/Profile";
import MyBookings from "../pages/User/MyBookings"; 

// Auth Pages
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Admin Pages
import Dashboard from "../pages/Admin/Dashboard";
import AddProperty from "../pages/Admin/AddProperty";
import EditProperty from "../pages/Admin/EditProperty";
import ManageUsers from "../pages/Admin/ManageUsers";
import ManageProperties from "../pages/Admin/ManageProperties";
import ManageBookings from "../pages/Admin/ManageBookings";
import ManageReviews from "../pages/Admin/ManageReviews";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/properties/:id" element={<PropertyDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<AdminRoute />}>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/add-property" element={<AddProperty />} />
        <Route path="/admin/edit-property/:id" element={<EditProperty />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/properties" element={<ManageProperties />} />
        <Route path="/admin/bookings" element={<ManageBookings />} />
        <Route path="/admin/reviews" element={<ManageReviews />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;