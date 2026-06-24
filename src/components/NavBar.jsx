import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center py-4 gap-4 sm:gap-0">
          <h1 className="text-2xl font-bold">
            <span className="text-blue-500">Contacts</span>
            <span className="text-white"> App</span>
          </h1>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <Link to={"home"}>
              <a href="#" className="text-white hover:text-blue-400 transition">
                Home
              </a>
            </Link>

            <Link to={"contacts"}>
              <a href="#" className="text-white hover:text-blue-400 transition">
                Contacts
              </a>
            </Link>
            <Link to={"fovourite-contacts"}>
              <a href="#" className="text-white hover:text-blue-400 transition">
                ⭐ Favorites
              </a>
            </Link>

            <Link to={"add-contacts"}>
              <a
                href="#"
                className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition"
              >
                + Add Contact
              </a>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
