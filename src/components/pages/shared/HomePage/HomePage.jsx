


// import { useQuery } from '@tanstack/react-query';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import FeaturedDonation from '../FeaturedDonation';
// import LatestCharityRequests from "../LatestCharityRequests";

// const HomePage = () => {
//   const axiosInstance = useAxiosSecure();

// const { data: donations = [], isLoading: loadingDonations } = useQuery({
//   queryKey: ['verifiedDonations'],
//   queryFn: async () => {
//     const res = await axiosInstance.get('/donations/verified');
//     console.log(res.data)
//     return res.data;
//   },
// });

// // Get all featured donations sorted by createdAt desc (latest first)
// const featuredDonations = donations
//   .filter(donation => donation.featured === true)
//   .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

// // Get non-featured donations sorted by createdAt desc
// const nonFeaturedDonations = donations
//   .filter(donation => donation.featured !== true)
//   .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

// // Combine featured and non-featured, limit total to 4
// const finalDonations = [
//   ...featuredDonations,
//   ...nonFeaturedDonations,
// ].slice(1, 5);  // <== very important, limits total length to 4


//   // Fetch latest charity requests
//   const { data: requests = [], isLoading: loadingRequests } = useQuery({
//     queryKey: ['latestCharityRequests'],
//     queryFn: async () => {
//       const res = await axiosInstance.get('/charity/latest-requests');
//       return res.data;
//     },
//   });

//   if (loadingDonations || loadingRequests) return <div>Loading...</div>;

//   return (
//     <div>
//       <FeaturedDonation donations={finalDonations} />
//       <LatestCharityRequests requests={requests} />
//     </div>
//   );
// };

// export default HomePage;


import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import FeaturedDonation from '../FeaturedDonation';
import LatestCharityRequests from "../LatestCharityRequests";

const HomePage = () => {
  const axiosInstance = useAxiosSecure();

  const { data: donations = [], isLoading: loadingDonations } = useQuery({
    queryKey: ['verifiedDonations'],
    queryFn: async () => {
      const res = await axiosInstance.get('/donations/verified');
      return res.data;
    },
  });

  const featuredDonations = donations
    .filter(d => d.featured === true)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const nonFeaturedDonations = donations
    .filter(d => !d.featured)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const finalDonations = [...featuredDonations, ...nonFeaturedDonations].slice(0, 4);

  const { data: requests = [], isLoading: loadingRequests } = useQuery({
    queryKey: ['latestCharityRequests'],
    queryFn: async () => {
      const res = await axiosInstance.get('/charity/latest-requests');
      return res.data;
    },
  });

  if (loadingDonations || loadingRequests) return <div>Loading...</div>;

  return (
    <div>
      <FeaturedDonation donations={finalDonations} />
      <LatestCharityRequests requests={requests} />
    </div>
  );
};

export default HomePage;
