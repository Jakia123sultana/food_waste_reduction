// import { useQuery } from "@tanstack/react-query";
// import useAuth from "../../hooks/useAuth";
// import useAxiosSecure from "../../hooks/useAxiosSecure";
// import { motion } from "framer-motion";
// import { ImSpinner9 } from "react-icons/im";
// const ReceivedDonations = ({ onReview }) => {
//   const { user } = useAuth();
//   const axios = useAxiosSecure();

//   const { data: received = [] ,isLoading} = useQuery({
//     queryKey: ["charity-received", user.email],
//     queryFn: () =>
//       axios
//         .get(`/charity/${encodeURIComponent(user.email)}/received`)
//         .then((res) =>res.data),
//   });
//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
//       </div>
//     );
//   }
//   return (
//     <>
//       <h1 className="text-2xl font-bold text-yellow-700 m-8">
//         Received Donations
//       </h1>
//       <div className="">
//         {received.map((r, index) => (
//           <motion.div
//             key={r._id}
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: index * 0.1, duration: 0.4 }}
//             className="border-yellow-500 rounded-2xl shadow-lg p-6 hover:shadow-xl transition duration-300 bg-white"
//           >
//             <h2 className="text-2xl font-bold text-yellow-700 mb-2">
//               {r.donationTitle}
//             </h2>
//             <div className="text-black space-y-1 text-lg">
//               <p>
//                 <span className="font-semibold">Restaurant:</span>{" "}
//                 {r.restaurantName}
//               </p>
//               <p>
//                 <span className="font-semibold">Food:</span> {r.foodType}
//               </p>
//               <p>
//                 <span className="font-semibold">Quantity:</span> {r.quantity}
//               </p>
//               <p>
//                 <span className="font-semibold">Pickup Time:</span>{" "}
//                 {r.pickupDate}
//               </p>
//             </div>
//             <button
//               onClick={() => onReview(r)}
//               className="mt-4 p-2 text-white font-semibold py-2 rounded-lg bg-yellow-700 hover:text-black transition duration-300"
//             >
//               Give Review
//             </button>
//           </motion.div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default ReceivedDonations;

// import { useQuery } from "@tanstack/react-query";
// import { motion } from "framer-motion";
// import { ImSpinner9 } from "react-icons/im";
// import { IoIosStar } from "react-icons/io";
// import {
//   FaMapMarkerAlt,
//   FaUtensils,
//   FaWeight,
//   FaClock,
//   FaRegStar,
// } from "react-icons/fa";
// import useAuth from "../../hooks/useAuth";
// import useAxiosSecure from "../../hooks/useAxiosSecure";

// const ReceivedDonations = ({ onReview }) => {
//   const { user } = useAuth();
//   const axios = useAxiosSecure();

//   const { data: received = [], isLoading } = useQuery({
//     queryKey: ["charity-received", user.email],
//     queryFn: () =>
//       axios
//         .get(`/charity/${encodeURIComponent(user.email)}/received`)
//         .then((res) => res.data),
//   });

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
//       </div>
//     );
//   }

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1 },
//     },
//   };
//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     show: { opacity: 1, y: 0 },
//   };

//   return (
//     <>
//       <h1 className="text-2xl font-bold text-yellow-700 m-8">
//         Received Donations
//       </h1>
//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         animate="show"
//         className="space-y-6 px-4 md:px-14"
//       >
//         {received.map((r) => (
//           <motion.div
//             key={r._id}
//             variants={cardVariants}
//             className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6"
//           >
//             <div className="flex justify-between">
//               <div className="w-2/6">
//                 {r.photo && (
//                   <img
//                     src={r.photo}
//                     alt={r.donationTitle}
//                     className="w-full h-60 object-cover rounded-lg"
//                   />
//                 )}
//               </div>
//               <div className="w-3/5">
//               <div className="flex justify-between">
//                 <h2 className="text-2xl font-semibold text-yellow-700 mb-2 mt-10">
//                   {r.donationTitle}
//                 </h2>
//                <div className="grid grid-cols-3 mt-12">
//                 {/* <IoIosStar className="text-yellow-700"/> */}
//                 {/* <IoIosStar className="text-yellow-700"/>
//                 <IoIosStar className="text-yellow-700"/> */}
//                </div>
//                </div>
//                 <div className="text-gray-800 space-y-2 text-lg">
//                   <p className="flex items-center gap-2">
//                     <FaMapMarkerAlt className="text-yellow-600" />
//                     <span>
//                        {r.restaurantName}-<span>Restaurant</span>
//                     </span>
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <FaUtensils className="text-yellow-600" />
//                     <span>
//                       <b></b> {r.foodType}
//                     </span>
//                   </p>
//                   <div className="flex items-center gap-6 justify-between">
//                     <p className="flex items-center gap-2">
//                       <FaWeight className="text-yellow-600" />
//                       <span>
//                         <b></b> {r.quantity}
//                       </span>
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <FaClock className="text-yellow-600" />
//                       <span>
//                         <b></b> {r.pickupDate}
//                       </span>
//                     </p>
//                   </div>
//                 </div>
//               <div className="flex justify-end">
//                   <motion.button
//                   onClick={() => onReview(r)}
//                   whileTap={{ scale: 0.95 }}
//                   className="mt-4 px-4 bg-yellow-700 hover:bg-yellow-800 text-white font-semibold py-2 rounded-lg transition "
//                 >
//                   Give Review
//                 </motion.button>
//               </div>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>
//     </>
//   );
// };

// export default ReceivedDonations;

import React, {useState} from "react";
import {useQuery} from "@tanstack/react-query";
import {motion} from "framer-motion";
import {ImSpinner9} from "react-icons/im";
import {
  FaMapMarkerAlt,
  FaUtensils,
  FaWeight,
  FaClock,
  FaStar,
  FaRegStar,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ReceivedDonations = () => {
  const {user} = useAuth();
  const axios = useAxiosSecure();

  const {data: received = [], isLoading} = useQuery({
    queryKey: ["charity-received", user.email],
    queryFn: () =>
      axios
        .get(`/charity/${encodeURIComponent(user.email)}/received`)
        .then((res) => res.data),
  });

  // Modal & form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);
console.log( selectedDonation?.photo);



  // Review form states for all review fields:
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [description, setDescription] = useState("");


  // Open modal and prefill if needed
  const openReviewModal = (donation) => {
    setSelectedDonation(donation);
    // Prefill rating and description if review exists on donation object
    setRating(donation.rating || 0);
    setDescription(donation.description || "");
    setIsModalOpen(true);
  };

  const closeReviewModal = () => {
    setIsModalOpen(false);
    setSelectedDonation(null);
  };

  const handleStarClick = (value) => {
    setRating(value);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please provide a rating.");
      return;
    }

    try {
      // Construct review data with all the required fields
     const reviewData = {
  donationId: selectedDonation._id,
  userEmail: user?.email,
  userPhoto: user?.photoURL,
  name: user?.displayName,
  restaurantName: selectedDonation.restaurantName,
  donationtPhoto: selectedDonation.photo || selectedDonation.donationtPhoto, // keep old name
  donationTitle: selectedDonation.donationTitle,
     description,
        rating,
        createdAt: new Date().toISOString(),
};


       await axios.post("/reviews", reviewData);

      alert("Review submitted successfully!");
      closeReviewModal();
      // optionally refetch query here to update reviews list
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  const containerVariants = {
    hidden: {opacity: 0},
    show: {
      opacity: 1,
      transition: {staggerChildren: 0.1},
    },
  };
  const cardVariants = {
    hidden: {opacity: 0, y: 30},
    show: {opacity: 1, y: 0},
  };

  return (
    <>
      <h1 className="text-2xl font-bold text-yellow-700 m-8">
        Received Donations
      </h1>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-6 px-4 md:px-14"
      >
        {received.map((r) => (
          <motion.div
            key={r._id}
            variants={cardVariants}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6"
          >
            <div className="flex justify-between">
              <div className="w-2/6">
                {r.photo && (
                  <img
                    src={r.photo}
                    alt={r.donationTitle}
                    className="w-full h-60 object-cover rounded-lg"
                  />
                )}
              </div>
              <div className="w-3/5">
                <div className="flex justify-between">
                  <h2 className="text-2xl font-semibold text-yellow-700 mb-2 mt-10">
                    {r.donationTitle}
                  </h2>
                  <div className="grid grid-cols-3 mt-12">
                    {/* Star display can go here */}
                  </div>
                </div>
                <div className="text-gray-800 space-y-2 text-lg">
                  <p className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-yellow-600" />
                    <span>
                      {r.restaurantName} - <span>Restaurant</span>
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FaUtensils className="text-yellow-600" />
                    <span>{r.foodType}</span>
                  </p>
                  <div className="flex items-center gap-6 justify-between">
                    <p className="flex items-center gap-2">
                      <FaWeight className="text-yellow-600" />
                      <span>{r.quantity}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FaClock className="text-yellow-600" />
                      <span>{r.pickupDate}</span>
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <motion.button
                    onClick={() => openReviewModal(r)}
                    whileTap={{scale: 0.95}}
                    className="mt-4 px-4 bg-yellow-700 hover:bg-yellow-800 text-white font-semibold py-2 rounded-lg transition"
                  >
                    Give Review
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal */}
      {isModalOpen && selectedDonation && (
         
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <motion.div
            initial={{scale: 0.8, opacity: 0}}
            animate={{scale: 1, opacity: 1}}
            exit={{scale: 0.8, opacity: 0}}
            className="bg-white rounded-xl max-w-md w-full p-6 shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-4">
              Review for: {selectedDonation.donationTitle}
            </h2>

            {/* Show donation photo */}
            {selectedDonation.photo || selectedDonation.donationtPhoto ? (
              <img
                src={selectedDonation.photo || selectedDonation.donationtPhoto}
                alt={selectedDonation.donationTitle}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
            ) : null}

            <form onSubmit={handleSubmitReview}>
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) =>
                  rating >= star || hoverRating >= star ? (
                    <FaStar
                      key={star}
                      className="text-yellow-500 cursor-pointer"
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    />
                  ) : (
                    <FaRegStar
                      key={star}
                      className="text-yellow-500 cursor-pointer"
                      onClick={() => handleStarClick(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    />
                  )
                )}
              </div>
              <textarea
                className="w-full border border-gray-300 rounded-md p-2 mb-4 resize-none"
                rows={4}
                placeholder="Write your review..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeReviewModal}
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-yellow-700 hover:bg-yellow-800 text-white transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default ReceivedDonations;
