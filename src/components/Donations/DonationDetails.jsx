// import { useParams } from "react-router";
// import { useQuery } from "@tanstack/react-query";
// import Swal from "sweetalert2";
// import useAuth from "../../hooks/useAuth";
// import useAxiosSecure from "../../hooks/useAxiosSecure";
// import RequestModal from "../Modals/RequestModal";
// import ReviewModal from "../Modals/ReviewModal";
// import { useState, useEffect } from "react";
// import useUserRole from "../../hooks/useUserRole";
// import { motion } from "framer-motion";

// const DonationDetails = () => {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const role = useUserRole();
//   const axiosInstance = useAxiosSecure();

//   const [showRequestModal, setShowRequestModal] = useState(false);
//   const [showReviewModal, setShowReviewModal] = useState(false);
//   const [reviews, setReviews] = useState([]);

//   const {
//     data: donation = {},
//     isLoading,
//     refetch,
//   } = useQuery({
//     queryKey: ["donation", id],
//     queryFn: async () => {
//       const res = await axiosInstance.get(`/donations/${id}`);
//       return res.data;
//     },
//   });

//   // Fetch reviews separately on id or review modal change
//   useEffect(() => {
//     if (id) {
//       axiosInstance.get(`/reviews/${id}`).then((res) => {
//         setReviews(res.data);
//       });
//     }
//   }, [id, showReviewModal]);

//   const handleSaveToFavorites = async () => {
//     await axiosInstance.post("/favorites", {
//       userEmail: user.email,
//       donationId: id,
//     });
//     Swal.fire("Saved!", "Donation added to favorites", "success");
//   };

//   const handleConfirmPickup = async () => {
//     await axiosInstance.patch(`/donations/pickup/${id}`);
//     Swal.fire("Confirmed!", "Pickup marked as complete", "success");
//     refetch();
//   };

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center flex-col-reverse ">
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
//     <motion.div
//       className="max-w-8xl mx-auto pt-8 pb-8"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4 }}
//     >
//       <div className="flex flex-col lg:flex-row gap-10">
//         <div className="mr-15 lg:w-1/2 w-full">
//           <img
//             src={donation.imageURL}
//             alt={donation.title || "Donation"}
//             className="w-full h-90 object-cover rounded mr-6"
//           />
//           <h2 className="text-2xl font-bold text-yellow-700 mt-4 mb-2">
//             {donation.title}
//           </h2>
//           <p className="text-base md:text-lg mt-2 text-gray-700">
//             This donation includes {donation.foodType} with a quantity of{" "}
//             {donation.quantity}, available for pickup from the restaurant{" "}
//             {donation.restaurantName} between{" "}
//             {donation.pickupWindow?.start} and {donation.pickupWindow?.end}.
//           </p>
//         </div>
//         <div className="w-full lg:w-1/2 flex flex-col gap-4">
//           <div className="space-y-2 text-gray-800">
//             <p>
//               <strong>Restaurant Name:</strong> {donation.restaurantName}
//             </p>
//             <p>
//               <strong>Location:</strong> {donation.location}
//             </p>
//           </div>
//           <p>
//             <strong>Status:</strong> {donation.status}
//           </p>
//        <p>
//   <strong>Pickup Time:</strong> {new Date(donation.pickupWindow?.start).toLocaleString()} to{" "}
//   {new Date(donation.pickupWindow?.end).toLocaleString()}
// </p>

//           {donation.charityName && (
//             <p>
//               <strong>Assigned Charity:</strong> {donation.charityName}
//             </p>
//           )}

//           {/* Action Buttons */}
//           <div className="flex gap-2 mt-4">
//             <button
//               onClick={handleSaveToFavorites}
//               className="bg-black text-white px-4 py-2 text-base rounded shadow whitespace-nowrap"
//             >
//               Save to Favorites
//             </button>

//             {/* Request Modal (Charity only) */}
//             {role.role === "charity" && donation.status === "Verified" && (
//               <>
//                 <button
//                   onClick={() => setShowRequestModal(true)}
//                   className="bg-yellow-700 text-white px-4 py-2 text-base rounded shadow whitespace-nowrap"
//                 >
//                   Request Donation
//                 </button>
//                 <RequestModal
//                   isOpen={showRequestModal}
//                   onClose={() => setShowRequestModal(false)}
//                   donation={donation}
//                   refetch={refetch}
//                 />
//               </>
//             )}

//             {/* Confirm Pickup Button (Accepted only) */}
//             {role.role === "Charity" && donation.status === "Accepted" && (
//               <button
//                 onClick={handleConfirmPickup}
//                 className="bg-green-600 text-white px-3 py-1 rounded"
//               >
//                 Confirm Pickup
//               </button>
//             )}
//           </div>

//           {/* Reviews Section */}
//           <div className="mt-6">
//             <div className="flex items-center justify-between">
//               <h3 className="text-xl font-semibold">Reviews</h3>
//               <button
//                 onClick={() => setShowReviewModal(true)}
//                 className="bg-black text-white px-3 py-1 rounded"
//               >
//                 Add Review
//               </button>
//             </div>

//             {reviews.length === 0 ? (
//               <p className="text-gray-500 mt-2">No reviews yet.</p>
//             ) : (
//               reviews.map((review, index) => (
//                 <motion.div
//                   key={review._id || index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.8, delay: index * 0.1 }}
//                   className="mt-2 p-3 rounded bg-gray-50 shadow-sm"
//                 >
//                   <p className="font-semibold text-yellow-800">
//                     {review.name} ({review.rating}/5)
//                   </p>
//                   <p className="text-gray-700">{review.description}</p>
//                   <p className="text-sm text-gray-400">
//                     {new Date(review.createdAt).toLocaleString()}
//                   </p>
//                 </motion.div>
//               ))
//             )}
//           </div>

//           {/* Review Modal */}
//           <ReviewModal
//             isOpen={showReviewModal}
//             onClose={() => setShowReviewModal(false)}
//             donationId={id}
//             donation={donation}
//             refetch={refetch}
//           />
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default DonationDetails;
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import RequestModal from "../Modals/RequestModal";
import ReviewModal from "../Modals/ReviewModal";
import { useState, useEffect } from "react";
import useUserRole from "../../hooks/useUserRole";
import { motion } from "framer-motion";
import { FaHeart, FaStar, FaRegStar, FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

const DonationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const role = useUserRole();
  const axiosInstance = useAxiosSecure();

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState("description");
  const [quantity, setQuantity] = useState(1);

  const { data: donation = {}, isLoading, refetch } = useQuery({
    queryKey: ["donation", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/donations/${id}`);
      return res.data;
    },
  });

  useEffect(() => {
    if (id) {
      axiosInstance.get(`/reviews/${id}`).then((res) => setReviews(res.data));
    }
  }, [id, showReviewModal]);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const stars = [];
    for (let i = 0; i < fullStars; i++)
      stars.push(<FaStar key={i} className="text-red-500" />);
    if (halfStar) stars.push(<FaRegStar key="half" className="text-red-500" />);
    return <div className="flex gap-1">{stars}</div>;
  };

  const handleSaveToFavorites = async () => {
    await axiosInstance.post("/favorites", { userEmail: user.email, donationId: id });
    Swal.fire("Saved!", "Donation added to favorites", "success");
  };

  const handleConfirmPickup = async () => {
    await axiosInstance.patch(`/donations/pickup/${id}`);
    Swal.fire("Confirmed!", "Pickup marked as complete", "success");
    refetch();
  };

  if (isLoading) return <p className="text-center py-20">Loading...</p>;

  return (
    <motion.div
      className="max-w-7xl mx-auto py-12 px-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Image */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={donation.imageURL}
            alt={donation.title || "Donation"}
            className="w-[600px] h-[400px] object-cover rounded-md"
          />
        </div>

        {/* Right Info */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">{donation.title}</h1>

          {/* Quantity / Price */}
          <div className="flex items-center gap-4">
            <span className="text-red-600 text-xl font-semibold">
              {donation.quantity ? `Quantity: ${donation.quantity}` : ""}
            </span>
          </div>

          {/* Stars */}
       {/* Stars + Number of Reviews */}
<div className="flex items-center gap-3 mt-2">
  {renderStars(reviews?.length  || 0)}
  <span className="text-gray-500 text-sm">
    ({reviews?.length || 0} Customers Reviews)
  </span>
</div>

{/* Description */}
{/* Description */}
{/* Description */}
<p className="text-gray-700 text-lg leading-relaxed mt-4">
  {donation.description
    ? donation.description
    : `This donation includes freshly prepared ${donation.foodType} from ${donation.restaurantName}. 
       Each item is carefully prepared to ensure freshness and quality. 
       Available for pickup between ...`}
</p>




          {/* Quantity selector */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center border border-gray-300 rounded">
              {/* <button
                className="px-3 py-1 text-gray-700 font-bold"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button> */}
              
            </div>

            {/* Action Buttons */}
            <button
              onClick={handleSaveToFavorites}
              className="bg-red-600 text-white px-6 py-2 font-semibold rounded hover:bg-red-700 transition"
            >
              Save to Favorites
            </button>

            {role.role === "charity" && donation.status === "Verified" && (
              <>
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="bg-yellow-700 text-white px-6 py-2 font-semibold rounded hover:bg-yellow-800 transition"
                >
                  Request Donation
                </button>
                <RequestModal
                  isOpen={showRequestModal}
                  onClose={() => setShowRequestModal(false)}
                  donation={donation}
                  refetch={refetch}
                />
              </>
            )}

            {role.role === "charity" && donation.status === "Accepted" && (
              <button
                onClick={handleConfirmPickup}
                className="bg-green-600 text-white px-6 py-2 font-semibold rounded hover:bg-green-700 transition"
              >
                Confirm Pickup
              </button>
            )}

            <button className="border border-gray-300 p-2 rounded hover:bg-gray-100">
              <FaHeart className="text-gray-700" />
            </button>
          </div>

       {/* Category & Tags */}
<div className="flex flex-col gap-2 mt-6 text-gray-700">
  <p className="text-base">
    <span className="font-semibold">CATEGORY :</span>{" "}
    <span className="text-black">{donation.foodType || "Donation"}</span>
  </p>
  <p className="text-base">
    <span className="font-semibold">TAGS :</span>{" "}
    <span className="text-black">{donation.restaurantName || "Restaurant"}</span>
  </p>
</div>

{/* Share */}
<div className="flex items-center gap-4 mt-6">
  <span className="font-semibold text-gray-700">Share:</span>
  <div className="flex gap-3">
    <div className="p-2 rounded-full border border-gray-300 cursor-pointer transition">
      <FaFacebookF className="text-gray-600 " />
    </div>
    <div className="p-2 rounded-full border border-gray-300 bg-red-600 cursor-pointer transition">
      <FaTwitter className="text-white " />
    </div>
    <div className="p-2 rounded-full border border-gray-300  cursor-pointer transition">
      <FaInstagram className="text-gray-600 " />
    </div>
    <div className="p-2 rounded-full border border-gray-300  cursor-pointer transition">
      <FaPinterestP className="text-gray-600 " />
    </div>
  </div>
</div>

        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12 border-t border-gray-200 pt-4">
        <div className="flex gap-6 border-b border-gray-200 mb-4">
          <button
            onClick={() => setActiveTab("description")}
            className={`pb-2 font-semibold ${
              activeTab === "description"
                ? "border-b-2 border-red-600 text-black"
                : "text-gray-500"
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-2 font-semibold ${
              activeTab === "reviews"
                ? "border-b-2 border-red-600 text-black"
                : "text-gray-500"
            }`}
          >
            Reviews ({reviews.length})
          </button>
        </div>

        <div className="text-gray-700">
          {activeTab === "description" && (
<div className="mt-3 text-[15px] leading-7 text-gray-600">
  <p>
    {donation.description || 
      `This donation includes fresh items such as ${donation.foodType || "various foods"}, carefully prepared for distribution. 
      A total of ${donation.quantity || "N/A"} items are available, ensuring that those in need can benefit from a nutritious selection. 
      The donation comes from the restaurant named ${donation.restaurantName || "JA resturant"}, a trusted contributor in the community. 
      The restaurant can be contacted via email at ${donation.restaurantEmail || "resturant@gmail.com"} for any inquiries or special requests. 
      The pickup location is in ${donation.location || "N/A"}, conveniently accessible for volunteers and recipients.`}
  </p>

  <p className="mt-4">
    {donation.description2 || 
      `The designated pickup window starts on ${donation.pickupWindow.start || "N/A"} and ends on ${donation.pickupWindow.end || "N/A"}. 
      This donation has been ${donation.status || "pending"} and is ready for collection. 
      ${donation.featured ? "Featured on our platform, it highlights the commitment of local restaurants to reduce food waste." : ""} 
      Recipients are encouraged to coordinate with the restaurant to ensure a smooth pickup process. 
      Every item has been handled with care to maintain freshness and safety. 
      This donation helps promote sustainability, community support, and responsible food sharing.`}
  </p>
</div>

          )}
        {activeTab === "reviews" && (
  <div className="space-y-6">
    {reviews.length === 0 ? (
      <p className="text-gray-500 text-center italic">No reviews yet. Be the first to review!</p>
    ) : (
      reviews.map((review, index) => (
        <motion.div
          key={review._id || index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="p-5 rounded-2xl bg-white shadow-md border border-gray-100"
        >
          {/* Top row: Name + Stars */}
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-gray-800">{review.name}</h4>
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill={i < review.rating ? "#facc15" : "#e5e7eb"} // yellow-400 or gray-200
                  className="w-5 h-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1
                    1 0 00.95.69h3.462c.969 0 1.371 1.24.588
                    1.81l-2.8 2.034a1 1 0 00-.364
                    1.118l1.07 3.292c.3.921-.755
                    1.688-1.54 1.118l-2.8-2.034a1 1 0
                    00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1
                    1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1
                    1 0 00.951-.69l1.07-3.292z"
                    clipRule="evenodd"
                  />
                </svg>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="mt-3 text-gray-700">{review.description}</p>

          {/* Date */}
          <p className="mt-2 text-sm text-gray-400">
            {new Date(review.createdAt).toLocaleString()}
          </p>
        </motion.div>
      ))
    )}

    {/* Add Review Button */}
    <div className="text-center">
      <button
        onClick={() => setShowReviewModal(true)}
        className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition shadow-md"
      >
        Add Review
      </button>
    </div>

    <ReviewModal
      isOpen={showReviewModal}
      onClose={() => setShowReviewModal(false)}
      donationId={id}
      donation={donation}
      refetch={refetch}
    />
  </div>
)}

        </div>
      </div>
    </motion.div>
  );
};

export default DonationDetails;
