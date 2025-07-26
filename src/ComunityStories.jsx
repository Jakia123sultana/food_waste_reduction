// import React from 'react';
// import { useQuery } from '@tanstack/react-query';
// import Marquee from 'react-fast-marquee';
// import { motion } from 'framer-motion';
// import useAxiosSecure from './hooks/useAxiosSecure';

// export default function CommunityStories() {
//   const axios = useAxiosSecure();

//   const { data: reviews = [], isLoading, error } = useQuery({
//     queryKey: ['community-stories'],
//     queryFn: async () => {
//       const res = await axios.get('/allreviews');
//       return res.data;
//     },
//   });

//   if (isLoading) return <p className="text-center py-10">Loading stories...</p>;
//   if (error) return <p className="text-center py-10 text-red-600">Failed to load stories.</p>;
//   if (!reviews.length) return <p className="text-center py-10">No stories available.</p>;

//   return (
//     <section className="py-12  bg-gray-100">
//       <h2 className="text-3xl font-bold text-center mb-8 text-yellow-700">Community Stories</h2>
//       <Marquee gradient={false} speed={50}>
//         <div className="flex space-x-6">
//           {reviews.slice(0, 4).map((r) => (
//             <motion.div
//               key={r._id}
//               className="bg-white rounded-lg overflow-hidden shadow-lg w-90"
//               whileHover={{
//                 scale: 1.05,
//                 boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
//               }}
//               transition={{
//                 duration: 0.3,
//                 type: 'spring',
//                 stiffness: 300,
//                 damping: 20,
//               }}
//             >
//               <div className="h-40  overflow-hidden">
//                 <img
//                   src={r.donationtPhoto}
//                   alt={r.donationTitle}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="p-4">
//                 <div className="flex items-center mb-3">
//                   <img
//                     src={r.userPhoto}
//                     alt={r.name}
//                     className="w-10 h-10 rounded-full mr-3"
//                   />
//                   <div>
//                     <p className="font-semibold">{r.name}</p>
//                     <p className="text-sm text-gray-500">{r.restaurantName}-Restaurant</p>
//                   </div>
//                 </div>
//                 <h3 className="font-semibold mb-2">{r.donationTitle}</h3>
//                 <p className="text-gray-700 mb-3 italic">“{r.description}”</p>
//                 <div className="text-yellow-500 mb-2">
//                   {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
//                 </div>
//                 <p className="text-sm text-gray-500">{new Date(r.createdAt).toLocaleDateString()}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </Marquee>
//     </section>
//   );
// }
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Marquee from 'react-fast-marquee';
import { motion } from 'framer-motion';
import useAxiosSecure from './hooks/useAxiosSecure';

export default function CommunityStories() {
  const axios = useAxiosSecure();

  const { data: reviews = [], isLoading, error } = useQuery({
    queryKey: ['community-stories'],
    queryFn: async () => {
      const res = await axios.get('/allreviews');
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center py-10">Loading stories...</p>;
  if (error) return <p className="text-center py-10 text-red-600">Failed to load stories.</p>;
  if (!reviews.length) return <p className="text-center py-10">No stories available.</p>;

  return (
    <section className="py-12 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8 text-yellow-700">Community Stories</h2>
      <Marquee gradient={false} speed={50} className="overflow-visible">
        <div className="flex gap-6 pr-6">
          {reviews.slice(0, 4).map((r) => (
            <motion.div
              key={r._id}
              className="bg-white rounded-lg overflow-hidden shadow-lg w-80 flex-shrink-0"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
              }}
              transition={{
                duration: 0.3,
                type: 'spring',
                stiffness: 300,
                damping: 20,
              }}
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={r.donationtPhoto}
                  alt={r.donationTitle}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-center mb-3">
                  <img
                    src={r.userPhoto}
                    alt={r.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-sm text-gray-500">{r.restaurantName} - Restaurant</p>
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{r.donationTitle}</h3>
                <p className="text-gray-700 mb-3 italic">“{r.description}”</p>
                <div className="text-yellow-500 mb-2">
                  {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                </div>
                <p className="text-sm text-gray-500">
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
