// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
// import useAuth from '../../hooks/useAuth';
// import Swal from 'sweetalert2';

// const RestaurantRequestedDonations = () => {
//   const { user } = useAuth();
 
//   const axiosSecure = useAxiosSecure();
//   const queryClient = useQueryClient();

//   const { data: requests = [], isLoading } = useQuery({
//     queryKey: ['restaurant-requests', user?.email],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/restaurant/${user?.email}/requests`);
//       console.log(res.data)
//       return res.data;
//     },
//     enabled: !!user?.email,
//   });

//   const mutation = useMutation({
//     mutationFn: async ({ id, action }) => {
//       const res = await axiosSecure.patch(`/requests/${id}`, { action });
//       return res.data;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['restaurant-requests', user?.email] });
//       Swal.fire('Updated!', 'Request status updated.', 'success');
//     },
//     onError: () => {
//       Swal.fire('Error', 'Failed to update request', 'error');
//     },
//   });

//   const handleAction = (id, action) => {
//     mutation.mutate({ id, action });
//   };

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div className="p-4 overflow-x-auto">
//         <h1>requested Donation</h1>
//       <table className="table w-full">
//         <thead>
//           <tr>
//             <th>Donation Title</th>
//             <th>Food Type</th>
//             <th>Charity Name</th>
//             <th>Charity Email</th>
//             <th>Pickup Time</th>
//             <th>Description</th>
//             <th>Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {requests.map((req) => (
//             <tr key={req._id}>
//               <td>{req.title}</td>
//               <td>{req.foodType}</td>
//               <td>{req.charityName}</td>
//               <td>{req.charityEmail}</td>
//               <td>{req.pickupTime}</td>
//               <td>{req.description}</td>
//               <td>{req.status}</td>
//               <td className="space-x-1">
//                 {req.status === 'Pending' && (
//                   <>
//                     <button onClick={() => handleAction(req._id, 'accept')} className="btn btn-xs btn-success">Accept</button>
//                     <button onClick={() => handleAction(req._id, 'reject')} className="btn btn-xs btn-error">Reject</button>
//                   </>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default RestaurantRequestedDonations;


import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import { ImSpinner9 } from 'react-icons/im';

const RestaurantRequestedDonations = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ['restaurant-requests', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/restaurant/${user?.email}/requests`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const mutation = useMutation({
    mutationFn: async ({ id, action }) => {
      const res = await axiosSecure.patch(`/requests/${id}`, { action });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['restaurant-requests', user?.email] });
      Swal.fire('Updated!', 'Request status updated.', 'success');
    },
    onError: () => {
      Swal.fire('Error', 'Failed to update request', 'error');
    },
  });

  const handleAction = (id, action) => {
    mutation.mutate({ id, action });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <h1 className="text-3xl font-bold text-yellow-700 text-center mb-8 ">Requested Donations</h1>

      <div className="overflow-x-auto">
        <table className="table w-full border border-gray-200 rounded-xl shadow-md bg-white text-base">
          <thead className="text-white bg-yellow-700">
            <tr>
              <th className="p-3 text-left">Donation Title</th>
              <th className="p-3 text-left">Food Type</th>
              <th className="p-3 text-left">Charity Name</th>
              <th className="p-3 text-left">Charity Email</th>
              <th className="p-3 text-left">Pickup Time</th>
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <motion.tr
                key={req._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="hover:bg-yellow-50"
              >
                <td className="p-3">{req.donationTitle}</td>
                <td className="p-3">{req.foodType}</td>
                <td className="p-3">{req.charityName}</td>
                <td className="p-3">{req.charityEmail}</td>
                <td className="p-3">{req.pickupTime}</td>
                <td className="p-3">{req.description}</td>
                <td className="p-3 font-semibold text-sm">
                  <span className={
                    req.status === 'Pending' ? 'text-yellow-600' :
                    req.status === 'Accepted' ? 'text-green-600' :
                    'text-red-600'
                  }>
                    {req.status}
                  </span>
                </td>
                <td className="p-3 space-x-2">
                  {req.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => handleAction(req._id, 'accept')}
                        className="btn btn-xs bg-yellow-600 text-white hover:bg-yellow-700"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleAction(req._id, 'reject')}
                        className="btn btn-xs bg-black text-white hover:bg-gray-800"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default RestaurantRequestedDonations;
