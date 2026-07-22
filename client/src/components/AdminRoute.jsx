import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/authContext";
import Loader from "./Loader";


const AdminRoute = () => {

  const { user, loading } = useAuth();


  if (loading) {
    return <Loader />;
  }


  if (!user) {
    return <Navigate to="/login" replace />;
  }


  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }


  return <Outlet />;

};


export default AdminRoute;