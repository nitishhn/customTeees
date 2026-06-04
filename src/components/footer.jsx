// components/Footer.jsx

import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import { IoSend } from "react-icons/io5";

function Footer() {
  return (
    <footer className="bg-black text-white px-6 md:px-16 py-14">

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-800 pb-10">

        {/* BRAND */}
        <div>
          <h1 className="text-3xl font-black tracking-wide">
            Inkfiniti
          </h1>

          <p className="text-gray-400 mt-4 leading-relaxed text-sm">
            Create premium custom t-shirts with your own style,
            colors, artwork, and creativity.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6">

            <div className="bg-zinc-900 p-3 rounded-full hover:bg-white hover:text-black transition duration-300 cursor-pointer">
              <FaInstagram size={18} />
            </div>

            <div className="bg-zinc-900 p-3 rounded-full hover:bg-white hover:text-black transition duration-300 cursor-pointer">
              <FaFacebookF size={18} />
            </div>

            <div className="bg-zinc-900 p-3 rounded-full hover:bg-white hover:text-black transition duration-300 cursor-pointer">
              <FaTwitter size={18} />
            </div>

            <div className="bg-zinc-900 p-3 rounded-full hover:bg-white hover:text-black transition duration-300 cursor-pointer">
              <FaLinkedinIn size={18} />
            </div>

          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              Home
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Customize
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Collections
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Pricing
            </li>

            <li className="hover:text-white transition cursor-pointer">
              About Us
            </li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Support
          </h2>

          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-white transition cursor-pointer">
              FAQs
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Shipping Policy
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Return Policy
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Privacy Policy
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Terms & Conditions
            </li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Stay Updated
          </h2>

          <p className="text-gray-400 mb-5 text-sm">
            Subscribe for new drops, offers, and fashion updates.
          </p>

          <div className="flex items-center bg-zinc-900 rounded-full overflow-hidden border border-zinc-700">

            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-5 py-3 w-full outline-none text-sm"
            />

            <button className="bg-white text-black p-3 hover:bg-gray-300 transition duration-300">
              <IoSend size={18} />
            </button>

          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 text-gray-500 text-sm">

        <p>
          © 2026 Inkfiniti. All rights reserved.
        </p>

        <p>
          Designed with ❤️ for creators worldwide
        </p>

      </div>
    </footer>
  );
}

export default Footer;