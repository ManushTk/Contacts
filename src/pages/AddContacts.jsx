import React from "react";
import { useForm } from "react-hook-form";
import { contactsApi } from "../servises/api";
import { useNavigate } from "react-router-dom";

const AddContacts = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const navigate = useNavigate();

  const formData = async (data) => {
    // for favourite contact
    const newContact = {
      ...data,
      favorite: false,
    };

    await contactsApi.post("/", newContact);
    alert("Contact successfully saved...");
    reset();
    navigate("/contacts");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-slate-900 mb-6">
          Add <span className="text-blue-600">Contact</span>
        </h1>

        <form onSubmit={handleSubmit(formData)} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              {...register("name", {
                required: "Name is required",
              })}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <p className="text-red-500 text-sm mt-1">{errors.name?.message}</p>
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              {...register("email")}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              {...register("phone", {
                required: "Phone number is required",
              })}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <p className="text-red-500 text-sm mt-1">{errors.phone?.message}</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
          >
            Save Contact
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddContacts;
