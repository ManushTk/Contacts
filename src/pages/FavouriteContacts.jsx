import React, { useEffect, useState } from "react";
import { contactsApi } from "../servises/api";
import Loading from "../components/Loading";

const FavouriteContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);

      const res = await contactsApi.get();
      setContacts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  //get only favorite contacts..
  const favoriteContacts = contacts.filter((contact) => contact.favorite);

  const removeFavorite = async (contact) => {
    try {
      setLoading(true);

      await contactsApi.patch(`/${contact.id}`, {
        favorite: false,
      });

      await getData();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  if (loading === true) {
    return <Loading />;
  }

  if (favoriteContacts.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <h1 className="text-center text-2xl mt-10">
          No favorite contacts yet ⭐
        </h1>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-slate-900 mb-8">
        ⭐ <span className="text-blue-600">Favorite Contacts</span>
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteContacts.map((contact) => {
          const { id, name, email, phone } = contact;

          return (
            <div
              key={id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-300"
            >
              {/* Avatar */}
              <div className="w-16 h-16 mx-auto rounded-full bg-blue-700 flex items-center justify-center text-white text-2xl font-bold">
                {name?.charAt(0).toUpperCase()}
              </div>

              {/* Contact Details */}
              <h2 className="text-xl font-semibold text-center text-slate-900 mt-4">
                {name}
              </h2>

              <p className="text-gray-600 mt-3">
                <span className="font-semibold">Email:</span> {email}
              </p>

              <p className="text-gray-600 mt-2">
                <span className="font-semibold">Phone:</span> {phone}
              </p>
              <button
                onClick={() => removeFavorite(contact)}
                className="mt-5 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
              >
                Remove Favorite
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FavouriteContacts;
