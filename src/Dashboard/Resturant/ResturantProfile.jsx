import { useQuery } from '@tanstack/react-query';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { motion } from 'framer-motion';
import { ImSpinner9 } from "react-icons/im";
const RestaurantProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: r = {}, isLoading } = useQuery({
    queryKey: ['restaurant-profile', user?.email],
    enabled: !!user?.email,
    queryFn: () => axiosSecure.get(`/restaurant/profile/${user.email}`).then(res => res.data),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-6 bg-yellow-50 rounded-2xl shadow-xl max-w-md mx-auto mt-16"
    >
      <h2 className="text-3xl font-extrabold text-center mb-6 text-yellow-700">Restaurant Profile</h2>

      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-col items-center space-y-4"
      >
        <motion.img
          whileHover={{ scale: 1.05 }}
          src={r.photoURL || 'https://via.placeholder.com/100'}
          alt="Restaurant Logo"
          className="w-28 h-28 rounded-full object-cover shadow-md  border-yellow-200"
        />
        <p className="text-xl font-semibold text-black">{r.displayName}</p>
        <p className="text-sm text-black font-bold">{r.email}</p>
        <p className='text-sm text-black font-bold'>{r.
contactInfo}</p>
      </motion.div>
    </motion.div>
  );
};

export default RestaurantProfile;
