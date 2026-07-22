import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/authContext";


const Navbar = () => {

  const { user, logout } = useAuth();


  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };


  const navClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600";



  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="
        max-w-7xl 
        mx-auto 
        px-6 
        py-4 
        flex 
        justify-between 
        items-center
      ">


        {/* Logo */}

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          Rental Property Finder
        </Link>



        {/* Menu */}

        <div className="flex items-center gap-6">


          <NavLink
            to="/"
            className={navClass}
          >
            Home
          </NavLink>



          <NavLink
            to="/properties"
            className={navClass}
          >
            Properties
          </NavLink>



          {user && (
            <>
              <NavLink
                to="/wishlist"
                className={navClass}
              >
                Wishlist
              </NavLink>


              <NavLink
                to="/my-bookings"
                className={navClass}
              >
                My Bookings
              </NavLink>


              <NavLink
                to="/profile"
                className={navClass}
              >
                Profile
              </NavLink>
            </>
          )}




          {user?.role === "admin" && (
            <NavLink
              to="/admin/dashboard"
              className={navClass}
            >
              Admin
            </NavLink>
          )}



        </div>




        {/* Authentication */}

        <div className="flex items-center gap-4">


          {user ? (

            <>

              <span className="font-medium text-gray-700">
                Hi, {user.name}
              </span>


              <button
                onClick={handleLogout}
                className="
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  px-4
                  py-2
                  rounded-lg
                "
              >
                Logout
              </button>


            </>


          ) : (

            <>

              <Link
                to="/login"
                className="text-blue-600 font-medium"
              >
                Login
              </Link>



              <Link
                to="/register"
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-4
                  py-2
                  rounded-lg
                "
              >
                Register
              </Link>

            </>

          )}


        </div>


      </div>

    </nav>
  );
};


export default Navbar;