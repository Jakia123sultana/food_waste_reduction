import React from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { motion } from "framer-motion";
import { ImSpinner9 } from "react-icons/im";
import {
  FaMapMarkerAlt,
  FaUtensils,
  FaWeight,
} from "react-icons/fa";

const MyRequests = () => {
  const { user } = useAuth();
  const axios = useAxiosSecure();

  const { data: requests = [], refetch, isLoading } = useQuery({
    queryKey: ["charity-requests", user?.email],
    queryFn: () =>
      axios
        .get(`/charity/requests?email=${encodeURIComponent(user.email)}`)
        .then((res) => res.data),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => axios.delete(`/charity/requests/${id}`),
    onSuccess: () => refetch(),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-5xl text-yellow-600" />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-10 py-10 max-w-7xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-700 tracking-wide uppercase">
          My Donation Requests
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          View or cancel your pending donation requests.
        </p>
      </div>

      {requests.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-10">
          No requests found.
        </p>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {requests.map((r, i) => (
            <motion.div
              key={r._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="relative bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* IMAGE WRAPPER */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={r.photo}
                  alt="Donation"
                  className="w-full h-40 object-cover"
                />
                {/* STATUS BADGE */}
                <div
                  className={`absolute top-0 right-0 m-2 px-3 py-1 text-xs font-bold rounded-bl-lg shadow z-10 ${
                    r.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {r.status}
                </div>
              </div>

              {/* DETAILS */}
              <div className="flex-1 mt-4">
                <p className="flex items-center gap-2 text-xl">
                  <FaMapMarkerAlt className="text-yellow-600" />
                  <span>
                    {r.restaurantName} - <span>Restaurant</span>
                  </span>
                </p>
                <p className="flex items-center gap-2 text-lg mt-1 font-semibold">
                  <FaUtensils className="text-yellow-600" />
                  <span>{r.foodType}</span>
                </p>
                <div className="flex items-center gap-6 justify-between mt-2">
                  <p className="flex items-center gap-2">
                    <FaWeight className="text-yellow-600" />
                    <span className="text-lg font-semibold">{r.quantity}</span>
                  </p>
                </div>

                {r.status === "Pending" && (
                  <button
                    onClick={() => deleteMutation.mutate(r._id)}
                    className="mt-6 w-full bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white py-2 rounded-xl font-semibold shadow-md transition"
                  >
                    Cancel Request
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRequests;
