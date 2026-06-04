// components/Signup.jsx

import React, { useState } from "react";
import {
  FaGoogle,
  FaFacebookF,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-10">

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-6xl bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-black via-zinc-900 to-zinc-800 p-12">

          <h1 className="text-5xl font-black text-white leading-tight">
            Start Your <br /> Fashion Journey
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            Create unique t-shirts with your own creativity,
            designs, logos, and style.
          </p>

          <img
            src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb"
            alt="signup"
            className="mt-10 rounded-2xl h-80 object-cover"
          />
        </div>

        {/* RIGHT SECTION */}
        <div className="bg-zinc-950 p-8 md:p-12 flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-white">
            Create Account 🚀
          </h2>

          <p className="text-gray-400 mt-3">
            Join TeeCraft and start customizing your outfits.
          </p>

          {/* FORM */}
          <form className="mt-10 space-y-5">

            {/* FULL NAME */}
            <div>
              <label className="text-sm text-gray-300">
                Full Name
              </label>

              <div className="relative mt-2">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-white transition"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-300">
                Email Address
              </label>

              <div className="relative mt-2">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-12 pr-4 py-3 text-white outline-none focus:border-white transition"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-gray-300">
                Password
              </label>

              <div className="relative mt-2">

                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-12 pr-12 py-3 text-white outline-none focus:border-white transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>
            </div>

            {/* TERMS */}
            <div className="flex items-start gap-3 text-sm text-gray-400">
              <input type="checkbox" className="mt-1" />

              <p>
                I agree to the{" "}
                <span className="text-white cursor-pointer hover:text-gray-300">
                  Terms & Conditions
                </span>{" "}
                and{" "}
                <span className="text-white cursor-pointer hover:text-gray-300">
                  Privacy Policy
                </span>
              </p>
            </div>

            {/* SIGNUP BUTTON */}
            <button
              type="submit"
              className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-300 transition duration-300"
            >
              Create Account
            </button>

          </form>

          {/* DIVIDER */}
          <div className="flex items-center gap-4 my-8">

            <div className="flex-1 h-[1px] bg-zinc-700"></div>

            <p className="text-gray-500 text-sm">
              OR SIGN UP WITH
            </p>

            <div className="flex-1 h-[1px] bg-zinc-700"></div>

          </div>

          {/* SOCIAL BUTTONS */}
          <div className="grid grid-cols-2 gap-4">

            <button className="flex items-center justify-center gap-3 bg-zinc-900 border border-zinc-700 py-3 rounded-xl hover:bg-zinc-800 transition text-white">
              <FaGoogle />
              Google
            </button>

            <button className="flex items-center justify-center gap-3 bg-zinc-900 border border-zinc-700 py-3 rounded-xl hover:bg-zinc-800 transition text-white">
              <FaFacebookF />
              Facebook
            </button>

          </div>

          {/* LOGIN LINK */}
          <p className="text-center text-gray-400 mt-8 text-sm">
            Already have an account?{" "}
            <span className="text-white cursor-pointer hover:text-gray-300">
              Login
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;