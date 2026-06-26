import React, { useEffect, useState } from "react";
import { contactsApi } from "../servises/api";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);
      const res = await contactsApi.get();
      setContacts(res.data);
    } catch (err) {
      console.log("something went wrong...", err);
    } finally {
      setLoading(false);
    }
  };

  const dlt = async (id) => {
    await contactsApi.delete(`/${id}`);
    const newData = contacts.filter((contact) => {
      return id != contact.id;
    });
    setContacts(newData);
  };
  const toggleFavorite = async (contact) => {
    await contactsApi.patch(`/${contact.id}`, {
      favorite: !contact.favorite,
    });

    getData();
  };

  useEffect(() => {
    getData();
  }, []);

  if (loading === true) {
    return <Loading />;
  }

  if (contacts.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="bg-white shadow-lg rounded-xl p-8 text-center max-w-md">
          <div className="text-6xl mb-4">📇</div>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            No Contacts Found
          </h1>

          <p className="text-gray-600 mb-4">
            You haven't saved any contacts yet.
            <br />
          </p>

          <Link
            to="/add-contacts"
            className="inline-block bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            Add your first contact
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-slate-900 mb-8">
        Saved <span className="text-blue-600">Contacts</span>
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((contact) => {
          const { id, name, email, phone } = contact;

          return (
            <div
              key={id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-700 text-white text-2xl font-bold mx-auto mb-4">
                {name?.charAt(0)?.toUpperCase() || "?"}
              </div>

              <h2 className="text-xl font-semibold text-center text-slate-900">
                {name || "No Name"}
              </h2>

              <p className="text-gray-600 mt-3">
                <span className="font-semibold">Email:</span>{" "}
                {email || "No Email"}
              </p>

              <p className="text-gray-600 mt-2">
                <span className="font-semibold">Phone:</span>{" "}
                {phone || "No Phone"}
              </p>

              <div className="flex justify-between mt-6">
                <button
                  onClick={() => {
                    dlt(id);
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Delete
                </button>

                <button
                  onClick={() => toggleFavorite(contact)}
                  className="bg-yellow-700 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
                >
                  {contact.favorite ? "⭐ Favorited" : "☆ Favorite"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Contacts;
