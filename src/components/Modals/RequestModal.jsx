import React, {useState} from "react";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const RequestModal = ({isOpen, onClose, donation, refetch}) => {
  console.log(donation.imageURL);
  const axiosInstance = useAxiosSecure();
  const {user} = useAuth();
  console.log(user);
  const [description, setDescription] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axiosInstance.post("/requests", {
      donationId: donation._id,
      donationTitle: donation.title,
      foodType: donation.foodType,
      restaurantName: donation.restaurantName,
      restaurantEmail: donation.restaurantEmail,
      charityName: user.displayName,
      charityEmail: user.email,
      charityPhoto: user.photoURL,
      quantity:donation.quantity,
      photo:donation.imageURL,
      description,
      pickupTime,
      status: "Pending",
    });
    Swal.fire("Requested!", "Your request has been sent.", "success");
    onClose();
    refetch();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-lg space-y-4 w-full max-w-md"
      >
        <h2 className="text-xl font-semibold">Request Donation</h2>
        <div>
          <p>
            <strong>Donation:</strong> {donation.title}
          </p>
          <p>
            <strong>Restaurant:</strong> {donation.restaurantName}
          </p>
          <p>
            <strong>Charity:</strong> {user.displayName}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
        <textarea
          required
          placeholder="Request description..."
          className="w-full border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <input
          required
          type="time"
          className="w-full border p-2 rounded"
          value={pickupTime}
          onChange={(e) => setPickupTime(e.target.value)}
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
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default RequestModal;
