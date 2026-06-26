import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const userName = user?.name;
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-100 px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Hai👋 {userName} Welcome to{" "}
          <span className="text-blue-600">Contacts App</span>
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Organize, manage, and access your contacts effortlessly. Keep your
          favorite contacts just a click away.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to={"/contacts"}>
            {" "}
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
              View Contacts
            </button>
          </Link>

          <Link to={"/add-contacts"}>
            {" "}
            <button className="border-2 border-blue-700 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition">
              Add Contact
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              👥 Contacts
            </h3>
            <p className="text-gray-600">
              Store and manage all your contacts in one place.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              ⭐ Favorites
            </h3>
            <p className="text-gray-600">
              Quickly access your most important contacts.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              ➕ Add Contacts
            </h3>
            <p className="text-gray-600">
              Easily add new contacts whenever you need.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
