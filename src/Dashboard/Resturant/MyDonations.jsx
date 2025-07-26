// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import axios from 'axios';
// import { Link } from 'react-router';
// import useAuth from '../../hooks/useAuth';
// import useAxiosSecure from '../../hooks/useAxiosSecure';

// const MyDonations = () => {
//   const {user} = useAuth();
//   const axiosInstance = useAxiosSecure();
//   const queryClient = useQueryClient();

//   const { data: donations = [], isLoading } = useQuery({
//     queryKey: ['my-donations', user.email],
//     queryFn: async () => {
//       const res = await axiosInstance.get(`/my-donations?email=${user.email}`);
//       return res.data;
//     },
//   });

//   const deleteDonation = useMutation({
//     mutationFn: async (id) => {
//       await axiosInstance.delete(`/donations/${id}`);
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries(['my-donations', user.email]);
//     },
//   });

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
//       {donations.map(donation => (
//         <div key={donation._id} className="border rounded-xl shadow-lg p-4 space-y-2">
//           <img src={donation.imageURL} alt={donation.title} className="w-full h-48 object-cover rounded-lg" />
//           <h2 className="text-xl font-bold">{donation.title}</h2>
//           <p>Food Type: {donation.foodType}</p>
//           <p>Quantity: {donation.quantity}</p>
//           <p>Restaurant: {donation.restaurantName}</p>
//           <p>Status: <span className={`font-semibold ${donation.status === "Verified" ? "text-green-500" : donation.status === "Rejected" ? "text-red-500" : "text-yellow-500"}`}>{donation.status}</span></p>

//           <div className="flex gap-2 mt-2">
//             {donation.status !== 'Rejected' && (
//               <Link to={`/dashboard/update-donation/${donation._id}`} className="btn btn-sm btn-info">
//                 Update
//               </Link>
//             )}
//             <button
//               onClick={() => deleteDonation.mutate(donation._id)}
//               className="btn btn-sm btn-error"
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MyDonations;
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import Swal from 'sweetalert2';
import { ImSpinner9 } from "react-icons/im";

const MyDonations = () => {
  const { user } = useAuth();
  const axiosInstance = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: donations = [], isLoading } = useQuery({
    queryKey: ['my-donations', user.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosInstance.get(`/my-donations?email=${user.email}`);
      return res.data;
    },
  });

  const deleteDonation = useMutation({
    mutationFn: async (id) => {
      await axiosInstance.delete(`/donations/${id}`);
    },
    onSuccess: () => {
      Swal.fire({
        icon: 'success',
        title: 'Deleted!',
        text: 'Donation deleted successfully.',
      });
      queryClient.invalidateQueries(['my-donations', user.email]);
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  return (
    <div className="my-6 mx-4 lg:mx-20">
      <h1 className="text-3xl font-bold text-center mb-10 text-yellow-700">My Donations</h1>

      {donations.length === 0 ? (
        <p className="text-center text-lg text-gray-500">You haven't added any donations yet.</p>
      ) : (
        <div className="grid gap-6">
          {donations.map((donation) => (
            <motion.div
              key={donation._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-xl shadow-lg border border-gray-200 bg-white"
            >
              <div className="flex flex-col lg:flex-row gap-28">
                <img
                  src={donation.imageURL}
                  alt={donation.title}
                  className="w-full lg:w-64 h-40 ml-6 mt-4 object-cover rounded-md"
                />
                <div className="flex-1 space-y-2">
                  <h2 className="text-2xl font-bold text-yellow-700">{donation.title}</h2>
                  <p className="text-gray-600 font-medium">Food Type: {donation.foodType}</p>
                  <p className="text-gray-600 font-medium">Quantity: {donation.quantity}</p>
                  <p className="text-gray-600 font-medium">Restaurant: {donation.restaurantName}</p>

                  <p className="flex items-center gap-2 font-semibold">
                    Status:
                    {donation.status === 'Verified' && (
                      <span className="text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-5 h-5" /> Verified
                      </span>
                    )}
                    {donation.status === 'Pending' && (
                      <span className="text-yellow-600 flex items-center gap-1">
                        <Clock className="w-5 h-5" /> Pending
                      </span>
                    )}
                    {donation.status === 'Rejected' && (
                      <span className="text-red-600 flex items-center gap-1">
                        <XCircle className="w-5 h-5" /> Rejected
                      </span>
                    )}
                  </p>

                  <div className="flex gap-3 mt-4">
                    {donation.status !== 'Rejected' && (
                      <Link
                        to={`/dashboard/updatedonation/${donation._id}`}
                        className="btn bg-yellow-700 text-white hover:bg-yellow-800 px-6 rounded"
                      >
                        Update
                      </Link>
                    )}
                    <button
                      onClick={() => deleteDonation.mutate(donation._id)}
                      className="btn bg-black text-white hover:bg-gray-800 px-6 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyDonations;
