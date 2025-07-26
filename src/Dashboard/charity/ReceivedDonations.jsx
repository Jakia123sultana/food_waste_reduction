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
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ImSpinner9 } from "react-icons/im";
import { IoIosStar } from "react-icons/io";
import {
  FaMapMarkerAlt,
  FaUtensils,
  FaWeight,
  FaClock,
  FaRegStar,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ReceivedDonations = ({ onReview }) => {
  const { user } = useAuth();
  const axios = useAxiosSecure();

  const { data: received = [], isLoading } = useQuery({
    queryKey: ["charity-received", user.email],
    queryFn: () =>
      axios
        .get(`/charity/${encodeURIComponent(user.email)}/received`)
        .then((res) => res.data),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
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
                {/* <IoIosStar className="text-yellow-700"/> */}
                {/* <IoIosStar className="text-yellow-700"/>
                <IoIosStar className="text-yellow-700"/> */}
               </div>
               </div>
                <div className="text-gray-800 space-y-2 text-lg">
                  <p className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-yellow-600" />
                    <span>
                       {r.restaurantName}-<span>Restaurant</span>
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FaUtensils className="text-yellow-600" />
                    <span>
                      <b></b> {r.foodType}
                    </span>
                  </p>
                  <div className="flex items-center gap-6 justify-between">
                    <p className="flex items-center gap-2">
                      <FaWeight className="text-yellow-600" />
                      <span>
                        <b></b> {r.quantity} 
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FaClock className="text-yellow-600" />
                      <span>
                        <b></b> {r.pickupDate}
                      </span>
                    </p>
                  </div>
                </div>
              <div className="flex justify-end">
                  <motion.button
                  onClick={() => onReview(r)}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 px-4 bg-yellow-700 hover:bg-yellow-800 text-white font-semibold py-2 rounded-lg transition "
                >
                  Give Review
                </motion.button>
              </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
};

export default ReceivedDonations;
