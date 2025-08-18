import React from "react";
import { FiCheck } from "react-icons/fi";
import { motion } from "framer-motion";

export default function FoodWasteSection() {
const points = [
  {
    title: "Help Feed the Needy",
    desc: "Donated food reaches children and communities in need, ensuring no one goes hungry.",
  },
  {
    title: "Reduce Environmental Impact",
    desc: "Minimizing food waste lowers greenhouse gas emissions and conserves valuable resources.",
  },
  {
    title: "Save Money & Resources",
    desc: "Efficient food usage reduces costs for restaurants and households while promoting sustainability.",
  },
  {
    title: "Build Stronger Communities",
    desc: "Encouraging food sharing fosters compassion, unity, and social responsibility within communities.",
  },
 
];

  const images = [
    "https://images.unsplash.com/photo-1546069901-eacef0df6022",
    "https://i.ibb.co.com/KpQpTP8F/poor3.jpg",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  ];

  return (
    <section className="max-w-6xl mx-auto px-6  bg-gray-50 ">
      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Left Side: Text */}
        <motion.div
          className="flex-1 p-6  text-black"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-center md:text-left ">
            Why Reducing Food Waste Matters
          </h2>
          <ul className="space-y-6 text-black">
            {points.map((point, index) => (
              <li key={index} className="flex items-start gap-4">
                <FiCheck className="text-black mt-1" size={44} />
                <div>
                  <h3 className="font-semibold text-lg">{point.title}</h3>
                  <p className="opacity-80">{point.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Side: Image Grid */}
        <motion.div
          className="flex-1 grid grid-cols-2 gap-4 w-full"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Row 1 */}
          <img
            src={images[0]}
            alt="Food Donation"
            className="w-full h-64 object-cover rounded-lg"
          />
          <img
            src={images[1]}
            alt="Child Food"
            className="w-full h-48 object-cover rounded-lg"
          />

          {/* Row 2 */}
          <img
            src={images[2]}
            alt="Restaurant Meal"
            className="w-full h-48 object-cover rounded-lg"
          />
          <img
            src={images[3]}
            alt="Food Sharing"
            className="w-full h-64 object-cover rounded-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}
