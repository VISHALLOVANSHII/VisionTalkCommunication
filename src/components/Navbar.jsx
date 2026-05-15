import React, { useState } from "react";
import logo from "../images/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 z-50 bg-black/90 backdrop-blur-lg px-6 md:px-10">
      <div className="flex items-center justify-between h-16 md:h-20 relative">
        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img
            className="h-15 sm:h-12 md:h-15 lg:h-14 md:w-15 lg:w-14 w-auto object-contain"
            src={logo}
            alt="logo"
          />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 text-white bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20">
          <Link to="/" className="hover:text-purple-400">
            Home
          </Link>
          <Link to="/about" className="hover:text-purple-400">
            About
          </Link>
          <Link to="/services" className="hover:text-purple-400">
            Services
          </Link>
          <Link to="/contact" className="hover:text-purple-400">
            Contact
          </Link>
        </div>

        {/* DESKTOP BUTTON */}
        <div className="hidden md:block">
          <a
            href="tel:+917225062177"
            className="rounded-full px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 flex items-center gap-2"
          >
            📞 Call Now
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white text-3xl"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10 px-6 py-6 space-y-4 text-white">
          <Link
            onClick={() => setIsOpen(false)}
            to="/"
            className="block hover:text-purple-400"
          >
            Home
          </Link>

          <Link
            onClick={() => setIsOpen(false)}
            to="/about"
            className="block hover:text-purple-400"
          >
            About
          </Link>

          <Link
            onClick={() => setIsOpen(false)}
            to="/services"
            className="block hover:text-purple-400"
          >
            Services
          </Link>

          <Link
            onClick={() => setIsOpen(false)}
            to="/contact"
            className="block hover:text-purple-400"
          >
            Contact
          </Link>

          {/* MOBILE CALL BUTTON */}
          <a
            href="tel:+917225062177"
            className="block text-center mt-4 rounded-full px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
          >
            📞 Call Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
