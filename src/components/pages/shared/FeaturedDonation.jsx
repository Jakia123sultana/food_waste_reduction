import { Link, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { ImSpinner9 } from "react-icons/im";
import { FaArrowRightLong,FaArrowLeftLong } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
const FeatureDonations = ({ donations = [], isLoading }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh] max-w-[80%]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  if (!donations.length) {
    return (
      <div className="flex justify-center items-center h-[50vh] text-gray-500 text-lg">
        No donations available.
      </div>
    );
  }

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto 
bg-gray-50

">
      {/* Heading with description */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 "
      >
        <h2 className="text-3xl md:text-4 text-black mb-4 font-bold">
          Featured Donations
        </h2>
        <p className="text-gray-700 md:text-lg max-w-2xl mx-auto">
          Explore the latest donations from local restaurants. Help us reduce food waste by contributing or spreading awareness about these initiatives.
        </p>
      </motion.div>

      {/* Donation cards grid */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {donations.map((donation, index) => (
          <motion.div
            key={donation._id}
            className="flex"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <div className="flex flex-col justify-between max-w-sm w-full h-[350px] rounded-2xl overflow-hidden shadow-md bg-white">
              <div className="h-56 overflow-hidden">
                <img
                  src={donation.imageURL}
                  alt={donation.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
             <div className=" flex flex-col ml-6  mt-8 flex-1">
  {/* Title with verified icon */}
  <div className="flex justify-start  items-center gap-2">
    <h2 className="text-xl font-semibold text-black ">
      {donation.title}
    </h2>
    {donation.status === "Verified" && (
      <MdVerified className="text-yellow-600 text-xl" title="Verified" />
    )}
  </div>

  {/* Food type and restaurant info */}
  <p className="mt-2 text-sm text-gray-600">
    {donation.foodType} – {donation.restaurantName}, {donation.location}
  </p>

  {/* Optional status if not verified */}
  {donation.status && donation.status !== "Verified" && (
    <p className="mt-1 text-sm text-gray-500">
      Status: {donation.status}
    </p>
  )}
</div>
<div className="mb-6 ml-6">
  <Link
    to={`/donation/${donation._id}`}  // route stays same
    className="flex items-center gap-2 text-black text-base font-bold hover:text-yellow-600 transition-colors"
  >
    <span>Show Details</span>
    <motion.div
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 group-hover:bg-yellow-200 transition-colors"
    >
      <FaArrowRightLong size={16} className="text-black" />
    </motion.div>
  </Link>
</div>


            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeatureDonations;
