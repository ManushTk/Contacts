import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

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
              <p className="text-white hover:text-blue-400 transition">Home</p>
            </Link>

            <Link to={"contacts"}>
              <p className="text-white hover:text-blue-400 transition">
                Contacts
              </p>
            </Link>
            <Link to={"fovourite-contacts"}>
              <p className="text-white hover:text-blue-400 transition">
                ⭐ Favorites
              </p>
            </Link>

            <Link to={"add-contacts"}>
              <p className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition">
                + Add Contact
              </p>
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
