import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import FeaturedDonation from '../FeaturedDonation';
import LatestCharityRequests from "../LatestCharityRequests";
import { motion } from 'framer-motion';

const HomePage = () => {
  const axiosInstance = useAxiosSecure();

  const { data: donations = [], isLoading: loadingDonations } = useQuery({
    queryKey: ['verifiedDonations'],
    queryFn: async () => {
      const res = await axiosInstance.get('/donations/verified');
      return res.data;
    },
  });

  const { data: requests = [], isLoading: loadingRequests } = useQuery({
    queryKey: ['latestCharityRequests'],
    queryFn: async () => {
      const res = await axiosInstance.get('/charity/latest-requests');
      return res.data;
    },
  });

  if (loadingDonations || loadingRequests)
    return (
      <div className="flex justify-center items-center h-[50vh] text-gray-500 text-lg">
        Loading...
      </div>
    );

  const featuredDonations = donations
    .filter(d => d.featured)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const nonFeaturedDonations = donations
    .filter(d => !d.featured)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const finalDonations = [...featuredDonations, ...nonFeaturedDonations].slice(0, 4);

  return (
    <div className="space-y-12 max-w-[90%] mx-auto">
      {/* Featured Donations Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.15 }}
      >
        <FeaturedDonation donations={finalDonations} />
      </motion.div>

      {/* Latest Charity Requests */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <LatestCharityRequests requests={requests} />
      </motion.div>
    </div>
  );
};

export default HomePage;
