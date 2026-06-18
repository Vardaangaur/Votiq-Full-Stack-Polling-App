import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">

      {/* LEFT SIDE - FORM */}
      <div className="w-full md:w-1/2 flex flex-col px-6 md:px-12 py-8 bg-white">

        {/* HEADER */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-blue-600 tracking-tight">
            Polling App
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Share opinions. Vote. Discover trends.
          </p>
        </div>

        {/* FORM WRAPPER (centering feel) */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            {children}
          </div>
        </div>

      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div className="hidden md:block w-1/2 h-screen relative bg-sky-50 bg-auth-bg-img bg-cover bg-center">

        {/* subtle overlay for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-sky-200/20" />

        {/* optional branding block */}
        <div className="absolute bottom-10 left-10 text-slate-700">
          <h3 className="text-lg font-semibold">
            Vote. Build. Decide.
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            A simple way to collect real opinions.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AuthLayout;