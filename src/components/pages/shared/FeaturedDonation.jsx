import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { ImSpinner9 } from "react-icons/im";
const FeatureDonations = ({ donations, isLoading }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto">
      <motion.h2
        className="text-3xl font-bold text-center text-yellow-600 mb-10 mt-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        🍽️ Featured Donations
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {donations.map((donation, index) => (
          <motion.div
            key={donation._id}
            className="mt-4 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <div className="max-w-sm  h-[400px] rounded-2xl overflow-hidden shadow-xl bg-[#1a1a1a] hover:shadow-orange-600/40 transition-all duration-300 group">
              <img
                src={donation.imageURL}
                alt={donation.title}
                className="w-full lg:h-46 h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5">
                <h2 className="text-xl font-bold text-yellow-600 group-hover:text-orange-500 transition-colors">
                  {donation.title}
                </h2>
                <p className="mt-1 text-sm text-gray-300">
                  {donation.foodType} – {donation.restaurantName}, {donation.location}
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Status: {donation.status}
                </p>
                <div className="mt-4 flex justify-center">
                  <button
                    className="px-6 py-2 bg-yellow-700 text-white rounded-xl font-medium shadow-md hover:bg-yellow-800 w-full"
                    onClick={() => navigate(`/donation/${donation._id}`)}
                  >
                    Donation Details
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeatureDonations;
