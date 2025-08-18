import { motion } from 'framer-motion';

const LatestCharityRequests = ({ requests = [] }) => {
  return (
    <section className="py-16 px-4 md:px-14 max-w-6xl mx-auto bg-gray-50 dark:bg-gray-900 rounded-2xl">
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-extrabold text-center text-black dark:text-white mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Latest Charity Requests
      </motion.h2>

      {/* Description */}
      <motion.p
        className="text-center text-gray-600 dark:text-gray-300 mb-24 max-w-3xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Explore the most recent charity requests submitted by organizations.  
        These requests highlight causes that need support from our community.
      </motion.p>

      {/* Requests grid with smaller gap */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {requests.map((req, index) => (
          <motion.div
            key={req._id}
            className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-2xl pt-16"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {/* Circular image positioned absolutely on top */}
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
              <img
                src={req.charityImage || "https://via.placeholder.com/150"}
                alt={req.charityName || 'Charity'}
                className="h-24 w-24 rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-md"
              />
            </div>

            {/* Card content */}
            <div className="px-6 pt-6 pb-8 text-center">
              <h3 className="text-xl font-bold text-black dark:text-white mb-2">
                {req.charityName || 'Unknown Charity'}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
                {req.description || 'No description available.'}
              </p>
              <p className="text-gray-500 dark:text-gray-400 italic text-sm">
                {req.donationTitle || 'Donation Title N/A'}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LatestCharityRequests;
