import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 text-gray-300 overflow-hidden">

      {/* GLOW BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute -top-20 left-1/4 w-72 h-72 bg-blue-600 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-600 rounded-full blur-[120px] opacity-20"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-wide">
            RentalFinder
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-gray-400">
            Find your dream rental property easily. Apartments, villas,
            and houses in your favorite locations with smooth experience.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-5 mt-6 text-2xl">

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <FaGithub />
            </a>

          </div>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="/properties" className="hover:text-blue-400 transition">Properties</a></li>
            <li><a href="/wishlist" className="hover:text-blue-400 transition">Wishlist</a></li>
            <li><a href="/login" className="hover:text-blue-400 transition">Login</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-5">
            Contact
          </h3>

          <div className="space-y-2 text-sm text-gray-400">
            <p>Email: mansigupta5388@gmail.com</p>
            <p>Phone: +91 8849718850</p>
            <p>India</p>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="relative border-t border-white/10 text-center py-5 text-sm text-gray-500">
        {new Date().getFullYear()} RentalFinder. Built with for property seekers.
      </div>

    </footer>
  );
};

export default Footer;