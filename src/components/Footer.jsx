import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 md:px-20 pt-16">
      
      {/* -------- Main Footer Content -------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

        {/* -------- Left Section -------- */}
        <div>
          <img src={assets.logo} alt="logo" className="w-40 mb-4" />
          <p className="text-sm leading-6">
            Prescripto is your trusted healthcare partner, helping you
            discover doctors and book appointments easily and securely.
          </p>
        </div>

        {/* -------- Center Section -------- */}
        <div>
          <h3 className="text-white font-semibold mb-4">COMPANY</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* -------- Right Section -------- */}
        <div>
          <h3 className="text-white font-semibold mb-4">GET IN TOUCH</h3>
          <ul className="space-y-2 text-sm">
            <li>📞 +1-212-456-7890</li>
            <li>✉️ prescripto@gmail.com</li>
          </ul>
        </div>

      </div>

      {/* -------- Copyright -------- */}
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        © 2025 Prescripto. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;
