import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { usersApi } from "../servises/api";

const Login = () => {
  const { register, handleSubmit,formState:{errors}, reset } = useForm();

  const navigate = useNavigate();

  const formData = async (data) => {
    try {
      // GET USERS
      const res = await usersApi.get("");

      const existingUserData = res.data;

      // CHECK USER
      const user = existingUserData.find(
        (item) => item.email === data.email && item.password === data.password,
      );

      // LOGIN SUCCESS
      if (user) {
        // STORE USER IN LOCAL STORAGE
        localStorage.setItem("user", JSON.stringify(user));

        reset();
        alert("Login Successful ✅");

        navigate("/home");
      } else {
        alert("Invalid Email or Password ❌");
      }
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Welcome Back
        </h1>

        <form onSubmit={handleSubmit(formData)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
          >
            Login
          </button>

          {/* Signup Link */}
          <p className="text-center text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-700 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
