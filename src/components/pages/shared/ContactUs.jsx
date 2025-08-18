import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";
import { RiTwitterXLine } from "react-icons/ri";

const ContactUs = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white text-black">
      <div className="max-w-6xl w-full mx-auto px-10 py-12 grid md:grid-cols-2 gap-16">
        {/* Left: Contact Form */}
        <div>
          <h1 className="text-3xl font-bold mb-4 text-black">Contact Our Team</h1>
          <p className="text-black mb-6">
            Got any questions about food donation or reducing food waste? We’re here to help. 
            Chat with our friendly team 24/7 and get started in less than 5 minutes.
          </p>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 bg-white text-black p-3 rounded w-full"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border border-gray-300 bg-white text-black p-3 rounded w-full"
              />
            </div>

            <input
              type="email"
              placeholder="yourname@example.com"
              className="border border-gray-300 bg-white text-black p-3 rounded w-full"
            />

            <div className="flex gap-2">
              <select className="border border-gray-300 bg-white text-black p-3 rounded">
                <option value="US">US</option>
                <option value="BD">BD</option>
                <option value="IN">IN</option>
              </select>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="border border-gray-300 bg-white text-black p-3 rounded w-full"
              />
            </div>

            <textarea
              placeholder="Leave us a message..."
              className="border border-gray-300 bg-white text-black p-3 rounded w-full"
              rows="4"
            ></textarea>

            <div className="grid grid-cols-2 gap-4 text-black">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" /> Food Donation
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" /> Volunteer
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" /> Awareness Campaign
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" /> Sustainability Advice
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" /> Collaboration
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" /> Other
              </label>
            </div>

            <button
              type="submit"
              className="bg-black text-white py-3 px-6 rounded hover:bg-green-800"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold mb-2 text-black">Chat with us</h2>
            <p className="text-black mb-2">
              Speak to our friendly team via live chat.
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 underline hover:text-green-600"
                >
                  <FiMessageCircle /> Start a live chat
                </a>
              </li>
              <li>
                <a
                  href="mailto:foodwaste@example.com"
                  className="flex items-center gap-2 underline hover:text-green-600"
                >
                  <FaEnvelope /> Shoot us an email
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-2 underline hover:text-green-600"
                >
                  <RiTwitterXLine /> Message us on X
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2 text-black">Call us</h2>
            <p className="text-black mb-2">
              Call our team Mon–Fri from 8am to 5pm.
            </p>
            <p className="flex items-center gap-2 text-black">
              <FaPhoneAlt /> +1 (555) 123-4567
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2 text-black">Visit us</h2>
            <a
              href="https://maps.google.com"
              className="flex items-center gap-2 underline text-black hover:text-green-600"
            >
              <FaMapMarkerAlt /> 123 Green Street, Eco City, USA
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
