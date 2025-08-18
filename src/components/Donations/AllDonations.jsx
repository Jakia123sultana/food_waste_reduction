// // src/Pages/AllDonations.jsx
// import { useQuery } from "@tanstack/react-query";
// import { useState } from "react";
// import { Link } from "react-router";
// import useAxiosSecure from "../../hooks/useAxiosSecure";
// import {
//   FaUtensils,
//   FaBoxes,
//   FaStore,
//   FaMapMarkerAlt,
//   FaCheckCircle,
//   FaHeart,
//   FaExclamationTriangle,
// } from "react-icons/fa";
// import { motion } from "framer-motion";  // added

// const divisions = ["Dhaka", "Chattogram", "Khulna", "Rajshahi", "Barisal", "Sylhet", "Rangpur", "Mymensingh"];

// const AllDonations = () => {
//   const axiosInstance = useAxiosSecure();

//   const [filters, setFilters] = useState({
//     location: "",
//     order: "asc",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFilters((prev) => ({ ...prev, [name]: value }));
//   };

//   const { data: donations = [], isLoading } = useQuery({
//     queryKey: ["verified-donations", filters],
//     queryFn: async () => {
//       const res = await axiosInstance.get(`/donations/verified`);
//       return res.data;
//     },
//   });

//   // Sorted safely by quantity
//   const sortedDonations = [...donations]
//     .filter((d) => (filters.location ? d.location === filters.location : true))
//     .sort((a, b) => {
//       const quantityA = Number(a.quantity);
//       const quantityB = Number(b.quantity);
//       return filters.order === "asc" ? quantityA - quantityB : quantityB - quantityA;
//     });

//   if (isLoading) {
//     // Replace loading skeleton with spinner
//     return (
//       <div className="flex justify-center items-center h-64">
//         <svg
//           className="animate-spin h-10 w-10 text-yellow-600"
//           xmlns="http://www.w3.org/2000/svg"
//           fill="none"
//           viewBox="0 0 24 24"
//         >
//           <circle
//             className="opacity-25"
//             cx="12"
//             cy="12"
//             r="10"
//             stroke="currentColor"
//             strokeWidth="4"
//           />
//           <path
//             className="opacity-75"
//             fill="currentColor"
//             d="M4 12a8 8 0 018-8v8z"
//           />
//         </svg>
//       </div>
//     );
//   }

//   return (
//     <div className="p-4">
//       {/* 🔍 Filters */}
//       <div className="flex flex-wrap gap-3 mb-6">
//         <select
//           name="location"
//           value={filters.location}
//           onChange={handleChange}
//           className="select select-bordered w-52"
//         >
//           <option value="">📍 Filter by Division</option>
//           {divisions.map((div) => (
//             <option key={div} value={div}>
//               {div}
//             </option>
//           ))}
//         </select>

//         <select
//           name="order"
//           value={filters.order}
//           onChange={handleChange}
//           className="select select-bordered w-52"
//         >
//           <option value="asc">⬆️ Sort by Quantity (Low to High)</option>
//           <option value="desc">⬇️ Sort by Quantity (High to Low)</option>
//         </select>
//       </div>

//       {/* ⚠️ No Data */}
//       {sortedDonations.length === 0 ? (
//         <div className="flex items-center gap-2 text-red-600 font-semibold text-center justify-center mt-8">
//           <FaExclamationTriangle />
//           <span>No donations found!</span>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {sortedDonations.map((donation, idx) => (
//             // added motion.div for fade-in animation, delay by index
//             <motion.div
//               key={donation._id}
//               initial={{ opacity: 0, y: 15 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.1 }}
//               className="p-4 shadow-md border border-gray-200 rounded-lg"
//             >
//               <img
//                 src={donation.imageURL || donation.image}
//                 alt="Donation"
//                 className="w-full h-64 object-cover rounded"
//               />
//               <h3 className="text-xl font-bold text-yellow-700 text-center mt-6 mb-2">
//                 {donation.title}
//               </h3>
//               <p className="flex items-center gap-2">
//                 <FaUtensils className="text-yellow-600" /> <strong>Type:</strong>{" "}
//                 {donation.foodType}
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaBoxes className="text-yellow-600" /> <strong>Quantity:</strong>{" "}
//                 {donation.quantity}
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaStore className="text-yellow-600" /> <strong>Restaurant:</strong>{" "}
//                 {donation.restaurantName}
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaMapMarkerAlt className="text-yellow-600" /> <strong>Location:</strong>{" "}
//                 {donation.location}
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaCheckCircle className="text-green-600" /> <strong>Status:</strong>{" "}
//                 {donation.status}
//               </p>
//               {donation.charityName && (
//                 <p className="flex items-center gap-2">
//                   <FaHeart className="text-pink-500" /> <strong>Charity:</strong>{" "}
//                   {donation.charityName}
//                 </p>
//               )}
//               <div className="flex justify-center mt-3">
//                 <Link to={`/donation/${donation._id}`}>
//                   <button className="px-36 py-1 bg-yellow-700 text-white rounded hover:bg-yellow-800">
//                     Details
//                   </button>
//                 </Link>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AllDonations;

// src/Pages/AllDonations.jsx
// src/Pages/AllDonations.jsx
// src/Pages/AllDonations.jsx
// src/Pages/AllDonations.jsx
import React, {useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {Link} from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import {
  FaUtensils,
  FaCalendarAlt,
  FaComment,
  FaMapMarkerAlt,
  FaSortAmountDown,
  FaSortAmountUp,
} from "react-icons/fa";

const SectionTitle = ({children}) => (
  <div className="mb-5">
    <h3 className="text-lg font-extrabold tracking-tight">{children}</h3>
    <div className="h-[3px] w-10 bg-red-600 mt-2" />
  </div>
);

const LoadMore = () => (
  <button className="mt-4 inline-block bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wide px-4 py-2 rounded">
    Show Details
  </button>
);

const divisions = [
  "Dhaka",
  "Chattogram",
  "Khulna",
  "Rajshahi",
  "Barisal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

export default function AllDonations() {
  const axiosInstance = useAxiosSecure();
  const [filters, setFilters] = useState({
    location: "",
    order: "asc",
    search: "",
  });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFilters((prev) => ({...prev, [name]: value}));
  };

  const {data: donations = [], isLoading} = useQuery({
    queryKey: ["verified-donations", filters],
    queryFn: async () => {
      const res = await axiosInstance.get(`/donations/verified`);
      return res.data;
    },
  });

  const sortedDonations = [...donations]
    .filter((d) => (filters.location ? d.location === filters.location : true))
    .filter((d) =>
      filters.search
        ? d.title.toLowerCase().includes(filters.search.toLowerCase())
        : true
    )
    .sort((a, b) => {
      const quantityA = Number(a.quantity);
      const quantityB = Number(b.quantity);
      return filters.order === "asc"
        ? quantityA - quantityB
        : quantityB - quantityA;
    });
// Add at the top along with useState
const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 3;
const totalPages = Math.ceil(sortedDonations.length / itemsPerPage);

// Slice donations for current page
const currentDonations = sortedDonations.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <svg
          className="animate-spin h-10 w-10 text-yellow-600"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            className="opacity-25"
          />
          <path
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
            className="opacity-75"
          />
        </svg>
      </div>
    );

  return (
    <section className="py-12" style={{backgroundColor: "#f4f7fc"}}>
      <div className="max-w-[1180px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Posts */}
         
          {/* Left Column: Posts */}
<div className="lg:col-span-8 space-y-10">
  {currentDonations.length === 0 ? (
    <div className="flex items-center gap-2 text-red-600 font-semibold justify-center mt-8">
      No donations found!
    </div>
  ) : (
    currentDonations.map((donation) => (
      <article key={donation._id} className="bg-white rounded-xl overflow-hidden shadow-md">
        {donation.imageURL && (
          <img
            className="w-full h-90 object-cover rounded-lg"
            alt={donation.title}
            src={donation.imageURL || donation.image}
          />
        )}
        <div className="p-6">
          <ul className="flex flex-wrap items-center gap-5 text-xs text-gray-500 mb-2">
            <li className="flex items-center gap-1"><FaUtensils  className="text-red-600" size={15}/> {donation.restaurantName || "Admin"}</li>
            <li className="flex items-center gap-1"><FaMapMarkerAlt  className="text-red-600" size={15}/> {donation.location || "Unknown"}</li>
            <li className="flex items-center gap-1"><FaCalendarAlt  className="text-red-600" size={15}/> {new Date(donation.createdAt).toLocaleDateString()}</li>
            <li className="flex items-center gap-1"><FaComment  className="text-red-600" size={15}/> {donation.comments?.length || 0} Comments</li>
          </ul>
          <h2 className="mt-3 text-2xl font-extrabold text-gray-900">{donation.title}</h2>
          <p className="mt-3 text-[15px] leading-7 text-gray-600 line-clamp-3">
            {donation.description ||
              `This donation includes fresh items such as ${donation.foodType || "various foods"}, carefully prepared for distribution. 
              A total of ${donation.quantity || "N/A"} items are available. 
              The donation comes from ${donation.restaurantName || "Unknown"} in ${donation.location || "N/A"}.`}
          </p>
          <Link to={`/donation/${donation._id}`}>
            <LoadMore />
          </Link>
        </div>
      </article>
    ))
  )}

  {/* Pagination Buttons */}
  {totalPages > 1 && (
    <div className="flex justify-center gap-2 mt-6">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-3 py-1 rounded ${
            page === currentPage
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  )}
</div>


          {/* Right Column: Sidebar */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            {/* Search + Filters */}
            <div className="bg-white rounded-xl shadow-md p-5 space-y-4">
              <SectionTitle>Search & Filter</SectionTitle>
             
              {/* Location */}
              <select
                name="location"
                value={filters.location}
                onChange={handleChange}
                className="select select-bordered w-full"
              >
                <option value=""> Filter by Division</option>
                {divisions.map((div) => (
                  <option key={div} value={div}>
                    {div}
                  </option>
                ))}
              </select>

              {/* Quantity Sort */}
              <select
                name="order"
                value={filters.order}
                onChange={handleChange}
                className="select select-bordered w-full"
              >
                <option value="asc">
                  <FaSortAmountDown className="inline" /> Quantity Low to High
                </option>
                <option value="desc">
                  <FaSortAmountUp className="inline" /> Quantity High to Low
                </option>
              </select>
            </div>

            {/* Category */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <SectionTitle>Category</SectionTitle>
              <ul className="divide-y divide-gray-200">
                {sortedDonations.map((d) => (
                  <li
                    key={d._id}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span className="hover:text-red-600">{d.foodType}</span>
                    <span className="text-gray-500">({d.quantity})</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Post: Text + Thumb */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <SectionTitle>Recent Post</SectionTitle>
              <div className="space-y-4">
                {sortedDonations.slice(0, 5).map((d) => (
                  <Link
                    key={d._id}
                    to={`/donation/${d._id}`}
                    className="flex items-center gap-3 group"
                  >
                    <img
                      src={d.imageURL || d.image}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium leading-tight group-hover:text-red-600 line-clamp-2">
                        {d.title}
                      </p>
                      <span className="text-xs text-gray-500">
                        {new Date(d.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Post: 3x3 Image Grid */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <SectionTitle>Recent Post</SectionTitle>
              <div className="grid grid-cols-3 gap-2">
                {sortedDonations.slice(0, 9).map((d) => (
                  <Link key={d._id} to={`/donation/${d._id}`}>
                    <img
                      src={d.imageURL || d.image}
                      alt=""
                      className="w-full h-20 object-cover rounded-lg"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-xl shadow-md p-5">
              <SectionTitle>Popular Tags</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {sortedDonations.map((d, i) => (
                  <span
                    key={i}
                    className={`px-3 py-1 text-xs rounded-full ${
                      i === 0
                        ? "bg-red-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {d.foodType}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
