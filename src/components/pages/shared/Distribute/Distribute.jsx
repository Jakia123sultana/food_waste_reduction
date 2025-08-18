import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

export default function FoodHero() {
  return (
    <div className="bg-gray-50 w-full min-h-screen text-black font-sans">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Top Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Left: Big Circle Image */}
          <div className="flex justify-center md:justify-start">
            <div className="w-[260px] h-[400px] overflow-hidden rounded-[170px] shadow-lg">
              <img
                src="https://i.ibb.co/yFVFH7mf/burger.jpg"
                alt="Food"
                className="w-[369px] h-[525px] object-cover"
              />
            </div>
          </div>

          {/* Center: Text Content */}
          <div className="text-center md:text-left">
            <p className="uppercase text-yellow-600 tracking-widest text-lg font-bold mb-2">
              Welcome to FoodSaver
            </p>
            <h1 className="text-4xl font-extrabold leading-tight">
              Reduce  Food Waste <br /> Save Our Planet
            </h1>
            <p className="mt-4 text-gray-600 text-sm max-w-md mx-auto md:mx-0">
              Join our platform to rescue surplus food from restaurants and distribute it to those in need. Every meal counts in reducing food waste and supporting communities.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 text-sm justify-center md:justify-start">
              <span className="font-semibold text-yellow-600">Over 500 meals saved</span>
              <span className="text-gray-700">Monday to Friday · 10:00 TO 20:00</span>
              <span className="font-bold text-black">+44 1298 123 987</span>
            </div>
          </div>

          {/* Right: Small Circle Images */}
          <div className="flex flex-col justify-end md:justify-end gap-4">
            <div className="w-[280px] h-[180px] rounded-[170px] overflow-hidden border-4 border-white shadow-md ml-9">
              <img
                src="https://i.ibb.co.com/zVGHwpt1/poor.jpg"
                alt="Chef 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md flex ml-29 mt-12">
              <img
                src="https://i.ibb.co/1YKg3XcX/foodwaste2.png"
                alt="Food Waste"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div>
            <h2 className="text-4xl font-extrabold leading-snug">
              Join the Movement <br /> Reduce Waste & Help <br /> Communities
            </h2>
          </div>

          <div className="relative flex justify-center">
            <div className="w-60 h-60 md:w-76 md:h-76 rounded-full overflow-hidden shadow-lg">
              <img
                src="https://i.ibb.co.com/RfNDQwc/paneer.jpg"
                alt="Steak"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-12 -left-0 bg-yellow-300 rounded-full w-28 h-28 flex flex-col justify-center items-center font-extrabold shadow-lg">
              <span className="text-[10px] tracking-widest">JOIN</span>
              <span className="text-2xl">WITH</span>
              <span className="text-[10px]">US</span>
            </div>
          </div>

          <div>
            <ul className="mt-6 space-y-3 text-base">
              {[
                "Rescue surplus meals",
                "Support local charities",
                "Reduce environmental impact",
                "Track food donations easily",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="bg-black text-white w-6 h-6 rounded-full flex items-center justify-center">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
             <Link
  to="/donations" // your All Donations route
  className="px-6 py-3 rounded-2xl bg-yellow-600 text-white font-semibold shadow hover:bg-rose-600 transition"
>
  Start Donating
</Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Testimonial Section */}
      {/* <motion.section
        className="bg-white py-16 px-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold uppercase tracking-widest text-gray-800">
              TESTIMONIAL & REVIEWS
            </h1>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-xl font-semibold text-gray-700">
              What Our Volunteers Say
            </h2>
          </div>

          <div className="text-center mb-16 px-4">
            <blockquote className="text-lg italic text-gray-600 mb-4 max-w-2xl mx-auto leading-relaxed">
              "Thanks to this platform, we rescued hundreds of meals and helped families in need. Food waste is now a thing of the past!"
            </blockquote>
            <p className="text-gray-800 font-medium">Alex Morgan</p>
          </div>

          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-8">
              Meet Our Experts
            </h3>
            <div className="flex justify-center gap-12">
              <div>
                <p className="text-gray-800 font-medium">Sarah Williams</p>
              </div>
              <div>
                <p className="text-gray-800 font-medium">John Smith</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section> */}
    </div>
  );
}
