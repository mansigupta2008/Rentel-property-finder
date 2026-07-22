import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">


      <div className="
        max-w-7xl
        mx-auto
        px-6
        py-10
        grid
        md:grid-cols-3
        gap-8
      ">


        {/* About */}

        <div>

          <h2 className="
            text-2xl
            font-bold
            text-blue-400
          ">
            Rental Property Finder
          </h2>


          <p className="
            mt-3
            text-gray-300
            leading-6
          ">
            Find your dream rental property with ease.
            Browse apartments, houses, villas, and PGs
            at affordable prices.
          </p>

        </div>




        {/* Quick Links */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>


          <ul className="space-y-2">


            <li>
              <Link
                to="/"
                className="hover:text-blue-400"
              >
                Home
              </Link>
            </li>


            <li>
              <Link
                to="/properties"
                className="hover:text-blue-400"
              >
                Properties
              </Link>
            </li>


            <li>
              <Link
                to="/wishlist"
                className="hover:text-blue-400"
              >
                Wishlist
              </Link>
            </li>


            <li>
              <Link
                to="/login"
                className="hover:text-blue-400"
              >
                Login
              </Link>
            </li>


          </ul>

        </div>





        {/* Contact */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Contact Us
          </h3>


          <p className="text-gray-300">
            📍 Gujarat, India
          </p>


          <a
            href="mailto:mansigupta5388@gmail.com"
            className="
              block
              mt-2
              text-gray-300
              hover:text-blue-400
            "
          >
            📧 mansigupta5388@gmail.com
          </a>



          <a
            href="tel:+8849718850"
            className="
              block
              mt-2
              text-gray-300
              hover:text-blue-400
            "
          >
            📞 +8849718850
          </a>




          {/* Social Icons */}

          <div className="
            flex
            gap-5
            mt-5
            text-2xl
          ">


            <a
              href="#"
              className="hover:text-blue-400"
            >
              <FaFacebook />
            </a>



            <a
              href="#"
              className="hover:text-pink-500"
            >
              <FaInstagram />
            </a>



            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500"
            >
              <FaLinkedin />
            </a>




            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-400"
            >
              <FaGithub />
            </a>


          </div>


        </div>


      </div>





      {/* Copyright */}

      <div className="
        border-t
        border-gray-700
        py-4
        text-center
        text-gray-400
      ">

        © {new Date().getFullYear()} Rental Property Finder.
        All Rights Reserved.

      </div>


    </footer>
  );
};


export default Footer;