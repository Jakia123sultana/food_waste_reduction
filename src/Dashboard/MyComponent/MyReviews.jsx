import { useQuery } from '@tanstack/react-query';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { motion } from 'framer-motion';
import { ImSpinner9 } from "react-icons/im";
export default function MyReviews() {
  const { user } = useAuth();
  const axios = useAxiosSecure();

  const { data: reviews = [], refetch,isLoading } = useQuery({
    queryKey: ['my-reviews', user?.email],
    queryFn: async () => {
      const res = await axios.get(`/reviews?email=${user.email}`);
      return Array.isArray(res.data) ? res.data : [];
    }
  });
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }
  const handleDelete = async (id) => {
    if (confirm('Delete this review?')) {
      await axios.delete(`/reviews/${id}`);
      refetch();
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-center text-yellow-700 uppercase">
        My Reviews
      </h2>

      {reviews.length === 0 && (
        <p className="text-center text-gray-500 text-lg mt-4">No reviews yet.</p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((r, i) => (
          <motion.div
            key={r._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white  border-yellow-700 rounded-xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="p-5 space-y-2">
              <h3 className="text-xl font-semibold text-black">{r.donationTitle}</h3>
              <p className="text-xl text-yellow-700 font-medium">
                Restaurant: <span className="text-black">{r.restaurantName}</span>
              </p>
              <p className="text-base text-black">
                {new Date(r.createdAt).toLocaleString()}
              </p>
              <p className="text-black">{r.description}</p>
              <button
                onClick={() => handleDelete(r._id)}
                className="mt-2 inline-block px-8 py-1 bg-yellow-700 text-white rounded-md text-sm font-semibold hover:bg-black hover:text-yellow-400 transition"
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
