import React from "react";
import { NavLink } from "react-router";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaPaperPlane,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
        {/* About Project */}
        <div>
          <h2 className="text-xl font-bold mb-4">Food Waste Reduce</h2>
          <p className="text-gray-300 leading-relaxed">
            Our mission is to reduce food waste and connect communities with
            surplus food resources. Together, we can fight hunger and protect
            the environment.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h2 className="text-xl font-bold mb-4">Useful Links</h2>
          <ul className="space-y-2 text-gray-300">
            <li>
              <NavLink to="/" className="hover:text-yellow-500">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/aboutus" className="hover:text-yellow-500">
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="hover:text-yellow-500">
                Contact Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/donations" className="hover:text-yellow-500">
                Donations
              </NavLink>
            </li>
            <li>
              
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact Us</h2>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> Dhaka, Bangladesh
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> foodwaste@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <FaPhone /> +880-1712345678
            </li>
          </ul>
        </div>

        {/* Newsletter & Social */}
        <div>
          <h2 className="text-xl font-bold mb-4">Get In Touch</h2>
          <div className="flex mb-4">
            <input
              type="text"
              placeholder="E-mail Address"
              className="w-full px-4 py-2 rounded-l bg-gray-50 text-black placeholder-black focus:outline-none"
            />
            <button className="bg-yellow-600 px-4 flex items-center justify-center rounded-r hover:bg-yellow-700">
              <FaPaperPlane className="text-white" />
            </button>
          </div>
          <div className="flex space-x-3">
            <NavLink
              to="https://www.facebook.com/share/18jN1Xxdn5/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="w-8 h-8 p-2 bg-[#1C2038] rounded-full hover:bg-yellow-600 cursor-pointer" />
            </NavLink>
            <NavLink
              to="https://github.com/Jakia123sultana"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="w-8 h-8 p-2 bg-[#1C2038] rounded-full hover:bg-yellow-600 cursor-pointer" />
            </NavLink>
            <NavLink
              to="https://www.linkedin.com/in/jakia-sultana-2b04102b0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="w-8 h-8 p-2 bg-[#1C2038] rounded-full hover:bg-yellow-600 cursor-pointer" />
            </NavLink>
            <FaInstagram className="w-8 h-8 p-2 bg-[#1C2038] rounded-full hover:bg-yellow-600 cursor-pointer" />
            <FaYoutube className="w-8 h-8 p-2 bg-[#1C2038] rounded-full hover:bg-yellow-600 cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="mt-16 text-center text-gray-500 pb-6">
        &copy; 2025 Food Waste Reduce. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
