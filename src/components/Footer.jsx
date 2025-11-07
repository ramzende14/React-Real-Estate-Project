import React from "react";
import { assets } from "../assets/assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Logo & About */}
        <div>
          <img src={assets.logo_dark} alt="Company Logo" className="w-32 mb-4" />
          <p className="text-gray-300 text-sm leading-relaxed">
            We help you find your dream property with trust, transparency, and
            a smooth buying experience. Explore premium residential and commercial
            real estate listings across prime locations.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="/properties" className="hover:text-white">Properties</a></li>
            <li><a href="/about" className="hover:text-white">About Us</a></li>
            <li><a href="/services" className="hover:text-white">Services</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>📍 Pune, Maharashtra, India</li>
            <li>📞 +91 98765 43210</li>
            <li>📧 info@realestate.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Real Estate Co. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
