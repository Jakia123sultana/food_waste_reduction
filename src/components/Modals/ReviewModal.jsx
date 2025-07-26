import React, {useState} from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const ReviewModal = ({isOpen, onClose, donationId, refetch, donation}) => {
  console.log(donation.imageURL);
  const {user} = useAuth();
  console.log(user);
  const axiosInstance = useAxiosSecure();
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axiosInstance.post("/reviews", {
      donationId,
      userEmail: user.email,
      userPhoto: user.photoURL,
      name: user.displayName,
      restaurantName: donation.restaurantName,
      donationtPhoto: donation.imageURL,
      donationTitle: donation.title,
      description,
      rating: parseInt(rating),
    });
    Swal.fire("Thanks!", "Your review has been submitted", "success");
    onClose();
    refetch();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-xl font-semibold">Add a Review</h2>
        <textarea
          required
          placeholder="Your review..."
          className="w-full border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <input
          required
          type="number"
          min="1"
          max="5"
          className="w-full border p-2 rounded"
          placeholder="Rating (1 to 5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewModal;
