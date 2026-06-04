// components/Login.jsx

import React, { useState } from "react";
import {
  FaGoogle,
  FaFacebookF,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-10">

      {/* CONTAINER */}
      <div className="w-full max-w-5xl bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-zinc-800 to-black p-12">

          <h1 className="text-5xl font-black text-white leading-tight">
            Design <br /> Your Style
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            Create premium custom t-shirts with your own
            creativity, colors, logos, and artwork.
          </p>

          <div className="mt-10">
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
              alt="Tshirt"
              className="rounded-2xl object-cover h-72 w-full"
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-zinc-950 p-8 md:p-12 flex flex-col justify-center">

          <h2 className="text-4xl font-bold text-white">
            Welcome Back 👋
          </h2>

          <p className="text-gray-400 mt-3">
            Login to continue customizing your fashion.
          </p>

          {/* FORM */}
          <form className="mt-10 space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-3 text-white outline-none focus:border-white transition"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-gray-300">
                Password
              </label>

              <div className="relative mt-2">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-3 text-white outline-none focus:border-white transition"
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

            {/* OPTIONS */}
            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-gray-400">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="text-white hover:text-gray-300 transition"
              >
                Forgot Password?
              </button>

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-300 transition duration-300"
            >
              Login
            </button>

          </form>

          {/* DIVIDER */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-[1px] bg-zinc-700"></div>

            <p className="text-gray-500 text-sm">
              OR CONTINUE WITH
            </p>

            <div className="flex-1 h-[1px] bg-zinc-700"></div>
          </div>

          {/* SOCIAL LOGIN */}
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

          {/* SIGNUP */}
          <p className="text-center text-gray-400 mt-8 text-sm">
            Don’t have an account?{" "}
            <span className="text-white cursor-pointer hover:text-gray-300">
              Sign Up
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;