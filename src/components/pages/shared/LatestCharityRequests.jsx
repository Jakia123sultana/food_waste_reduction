import { motion } from 'framer-motion';

const LatestCharityRequests = ({ requests }) => {
  return (
    <section className="py-10 px-4 md:px-14 max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl font-bold text-center text-yellow-700 mb-14 mt-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        🏥 Latest Charity Requests
      </motion.h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {requests.map((req, index) => (
          <motion.div
            key={req._id}
            className="relative bg-[#1a1a1a] rounded-2xl shadow-lg group hover:shadow-orange-600/40 transition-shadow duration-300 overflow-hidden pt-16 pb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            {/* Circular image centered above */}
            <div className="absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <img
                src={req.charityImage}
                alt={req.charityName || 'Charity'}
                className="h-20 w-20 rounded-full border-none object-cover group-hover:scale-110 transform transition-transform duration-300"
              />
            </div>

            <div className="px-6 pt-10 text-center">
              <h3 className="text-xl font-bold text-yellow-500 group-hover:text-orange-400 transition-colors">
                {req.charityName || 'Unknown Charity'}
              </h3>
              <p className="mt-2 text-gray-300 text-sm">
                <span className="font-semibold text-orange-400">Request:</span>{" "}
                {req.description || '-'}
              </p>
              <p className="mt-1 text-gray-400 italic text-sm">
                For: {req.donationTitle || 'N/A'}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LatestCharityRequests;
