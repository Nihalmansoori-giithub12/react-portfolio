import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#02060c] text-white pt-10 pb-6 mt-20">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Column 1 */}
          <div>
          <img
                src="/images/foodlogo3.png"
                className="w-[100px]"
                alt="Swiggy Logo"
                />
            <p className="text-gray-400 text-sm">
              Best food delivery service in Sikandrabad.
              Order your favorite meals anytime.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-[#fc8019] cursor-pointer">About</li>
              <li className="hover:text-[#fc8019] cursor-pointer">Careers</li>
              <li className="hover:text-[#fc8019] cursor-pointer">Blog</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: support@mama's.com</li>
              <li>Phone: +91 9536563744</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <FaFacebookF className="cursor-pointer hover:text-[#fc8019]" />
              <FaInstagram className="cursor-pointer hover:text-[#fc8019]" />
              <FaTwitter className="cursor-pointer hover:text-[#fc8019]" />
              <FaLinkedinIn className="cursor-pointer hover:text-[#fc8019]" />
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
          © 2026 Foodie. All rights reserved.
        </div>

      </div>
    </footer>
  );
}