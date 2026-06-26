import React from "react";

const Loading = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center">
        {/* Spinner */}
        <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

        {/* Loading Text */}
        <h2 className="mt-6 text-2xl font-bold text-slate-900">Loading...</h2>

        <p className="mt-2 text-gray-500 text-center">
          Please wait while we fetch your contacts.
        </p>
      </div>
    </div>
  );
};

export default Loading;
