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

const DonationDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const role = useUserRole();
  const axiosInstance = useAxiosSecure();

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviews, setReviews] = useState([]);

  const {
    data: donation = {},
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["donation", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/donations/${id}`);
      return res.data;
    },
  });

  // Fetch reviews separately on id or review modal change
  useEffect(() => {
    if (id) {
      axiosInstance.get(`/reviews/${id}`).then((res) => {
        setReviews(res.data);
      });
    }
  }, [id, showReviewModal]);

  const handleSaveToFavorites = async () => {
    await axiosInstance.post("/favorites", {
      userEmail: user.email,
      donationId: id,
    });
    Swal.fire("Saved!", "Donation added to favorites", "success");
  };

  const handleConfirmPickup = async () => {
    await axiosInstance.patch(`/donations/pickup/${id}`);
    Swal.fire("Confirmed!", "Pickup marked as complete", "success");
    refetch();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center flex-col-reverse ">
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
    <motion.div
      className="max-w-8xl mx-auto pt-8 pb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="mr-15 lg:w-1/2 w-full">
          <img
            src={donation.imageURL}
            alt={donation.title || "Donation"}
            className="w-full h-90 object-cover rounded mr-6"
          />
          <h2 className="text-2xl font-bold text-yellow-700 mt-4 mb-2">
            {donation.title}
          </h2>
          <p className="text-base md:text-lg mt-2 text-gray-700">
            This donation includes {donation.foodType} with a quantity of{" "}
            {donation.quantity}, available for pickup from the restaurant{" "}
            {donation.restaurantName} between{" "}
            {donation.pickupWindow?.start} and {donation.pickupWindow?.end}.
          </p>
        </div>
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <div className="space-y-2 text-gray-800">
            <p>
              <strong>Restaurant Name:</strong> {donation.restaurantName}
            </p>
            <p>
              <strong>Location:</strong> {donation.location}
            </p>
          </div>
          <p>
            <strong>Status:</strong> {donation.status}
          </p>
       <p>
  <strong>Pickup Time:</strong> {new Date(donation.pickupWindow?.start).toLocaleString()} to{" "}
  {new Date(donation.pickupWindow?.end).toLocaleString()}
</p>

          {donation.charityName && (
            <p>
              <strong>Assigned Charity:</strong> {donation.charityName}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleSaveToFavorites}
              className="bg-black text-white px-4 py-2 text-base rounded shadow whitespace-nowrap"
            >
              Save to Favorites
            </button>

            {/* Request Modal (Charity only) */}
            {role.role === "charity" && donation.status === "Verified" && (
              <>
                <button
                  onClick={() => setShowRequestModal(true)}
                  className="bg-yellow-700 text-white px-4 py-2 text-base rounded shadow whitespace-nowrap"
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

            {/* Confirm Pickup Button (Accepted only) */}
            {role.role === "Charity" && donation.status === "Accepted" && (
              <button
                onClick={handleConfirmPickup}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Confirm Pickup
              </button>
            )}
          </div>

          {/* Reviews Section */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Reviews</h3>
              <button
                onClick={() => setShowReviewModal(true)}
                className="bg-black text-white px-3 py-1 rounded"
              >
                Add Review
              </button>
            </div>

            {reviews.length === 0 ? (
              <p className="text-gray-500 mt-2">No reviews yet.</p>
            ) : (
              reviews.map((review, index) => (
                <motion.div
                  key={review._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="mt-2 p-3 rounded bg-gray-50 shadow-sm"
                >
                  <p className="font-semibold text-yellow-800">
                    {review.name} ({review.rating}/5)
                  </p>
                  <p className="text-gray-700">{review.description}</p>
                  <p className="text-sm text-gray-400">
                    {new Date(review.createdAt).toLocaleString()}
                  </p>
                </motion.div>
              ))
            )}
          </div>

          {/* Review Modal */}
          <ReviewModal
            isOpen={showReviewModal}
            onClose={() => setShowReviewModal(false)}
            donationId={id}
            donation={donation}
            refetch={refetch}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default DonationDetails;
