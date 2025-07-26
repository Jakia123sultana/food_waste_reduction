// // // src/Pages/AllDonations.jsx
// // import { useQuery } from "@tanstack/react-query";

// // import { Link } from "react-router";
// // import useAxiosSecure from "../../hooks/useAxiosSecure";

// // const AllDonations = () => {
// //     const axiosInstance = useAxiosSecure()
// //   const { data: donations = [], isLoading } = useQuery({
// //     queryKey: ['verified-donations'],
// //     queryFn: async () => {
// //       const res = await axiosInstance.get("/donations/verified");
// //       return res.data;
// //     }
// //   });

// //   if (isLoading) return <p>Loading donations...</p>;

// //   return (
// //     <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// //       {donations.map(donation => (
// //         <div key={donation._id} className="border rounded-lg p-4 shadow-md">
// //           <img src={donation.image} alt="Donation" className="w-full h-40 object-cover rounded" />
// //           <h3 className="text-xl font-bold mt-2">{donation.title}</h3>
// //           <p><strong>Type:</strong> {donation.foodType}</p>
// //           <p><strong>Quantity:</strong> {donation.quantity}</p>
// //           <p><strong>Restaurant:</strong> {donation.restaurantName}</p>
// //           <p><strong>Location:</strong> {donation.location}</p>
// //           <p><strong>Status:</strong> {donation.status}</p>
// //           {donation.charityName && <p><strong>Charity:</strong> {donation.charityName}</p>}
// //           <Link to={`/donation/${donation._id}`}>
// //             <button className="mt-2 px-4 py-1 bg-green-500 text-white rounded">Details</button>
// //           </Link>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default AllDonations;


// // src/Pages/AllDonations.jsx
// src/Pages/AllDonations.jsx
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import {
  FaUtensils,
  FaBoxes,
  FaStore,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaHeart,
  FaExclamationTriangle,
} from "react-icons/fa";
import { motion } from "framer-motion";  // added

const divisions = ["Dhaka", "Chattogram", "Khulna", "Rajshahi", "Barisal", "Sylhet", "Rangpur", "Mymensingh"];

const AllDonations = () => {
  const axiosInstance = useAxiosSecure();

  const [filters, setFilters] = useState({
    location: "",
    order: "asc",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["verified-donations", filters],
    queryFn: async () => {
      const res = await axiosInstance.get(`/donations/verified`);
      return res.data;
    },
  });

  // Sorted safely by quantity
  const sortedDonations = [...donations]
    .filter((d) => (filters.location ? d.location === filters.location : true))
    .sort((a, b) => {
      const quantityA = Number(a.quantity);
      const quantityB = Number(b.quantity);
      return filters.order === "asc" ? quantityA - quantityB : quantityB - quantityA;
    });

  if (isLoading) {
    // Replace loading skeleton with spinner
    return (
      <div className="flex justify-center items-center h-64">
        <svg
          className="animate-spin h-10 w-10 text-yellow-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* 🔍 Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          name="location"
          value={filters.location}
          onChange={handleChange}
          className="select select-bordered w-52"
        >
          <option value="">📍 Filter by Division</option>
          {divisions.map((div) => (
            <option key={div} value={div}>
              {div}
            </option>
          ))}
        </select>

        <select
          name="order"
          value={filters.order}
          onChange={handleChange}
          className="select select-bordered w-52"
        >
          <option value="asc">⬆️ Sort by Quantity (Low to High)</option>
          <option value="desc">⬇️ Sort by Quantity (High to Low)</option>
        </select>
      </div>

      {/* ⚠️ No Data */}
      {sortedDonations.length === 0 ? (
        <div className="flex items-center gap-2 text-red-600 font-semibold text-center justify-center mt-8">
          <FaExclamationTriangle />
          <span>No donations found!</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedDonations.map((donation, idx) => (
            // added motion.div for fade-in animation, delay by index
            <motion.div
              key={donation._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-4 shadow-md border border-gray-200 rounded-lg"
            >
              <img
                src={donation.imageURL || donation.image}
                alt="Donation"
                className="w-full h-64 object-cover rounded"
              />
              <h3 className="text-xl font-bold text-yellow-700 text-center mt-6 mb-2">
                {donation.title}
              </h3>
              <p className="flex items-center gap-2">
                <FaUtensils className="text-yellow-600" /> <strong>Type:</strong>{" "}
                {donation.foodType}
              </p>
              <p className="flex items-center gap-2">
                <FaBoxes className="text-yellow-600" /> <strong>Quantity:</strong>{" "}
                {donation.quantity}
              </p>
              <p className="flex items-center gap-2">
                <FaStore className="text-yellow-600" /> <strong>Restaurant:</strong>{" "}
                {donation.restaurantName}
              </p>
              <p className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-yellow-600" /> <strong>Location:</strong>{" "}
                {donation.location}
              </p>
              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-green-600" /> <strong>Status:</strong>{" "}
                {donation.status}
              </p>
              {donation.charityName && (
                <p className="flex items-center gap-2">
                  <FaHeart className="text-pink-500" /> <strong>Charity:</strong>{" "}
                  {donation.charityName}
                </p>
              )}
              <div className="flex justify-center mt-3">
                <Link to={`/donation/${donation._id}`}>
                  <button className="px-36 py-1 bg-yellow-700 text-white rounded hover:bg-yellow-800">
                    Details
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllDonations;











