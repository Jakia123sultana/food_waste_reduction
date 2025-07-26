import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { ImSpinner9 } from 'react-icons/im';
import { motion } from 'framer-motion';
import useAxiosSecure from '../../hooks/useAxiosSecure';

export default function ManageDonations() {
  const queryClient = useQueryClient();
  const axiosInstance = useAxiosSecure();

  // Fetch donations
  const { data: donations = [], isLoading } = useQuery({
    queryKey: ['admin-donations'],
    queryFn: async () => {
      const res = await axiosInstance.get('/admin-donations');
      return res.data.donations || res.data;
    },
  });

  // Verify mutation
  const verifyMutation = useMutation({
    mutationFn: (id) => axiosInstance.patch(`/donations/verify/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-donations']);
      Swal.fire("Verified!", "Donation marked as verified.", "success");
    },
  });

  // Reject mutation
  const rejectMutation = useMutation({
    mutationFn: (id) => axiosInstance.patch(`/donations/reject/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-donations']);
      Swal.fire("Rejected!", "Donation has been rejected.", "info");
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-700" />
      </div>
    );
  }

  return (
    <div className="px-2 md:px-6 lg:px-12">
      <h2 className="text-2xl font-bold mb-4 text-yellow-700">Manage Donations</h2>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="overflow-x-auto"
      >
        <table className="table w-full">
          <thead className="bg-yellow-700 text-white">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Type</th>
              <th>Restaurant</th>
              <th>Email</th>
              <th>Quantity</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations?.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.title}</td>
                <td>{item.foodType}</td>
                <td>{item.restaurantName}</td>
                <td>{item.restaurantEmail}</td>
                <td>{item.quantity}</td>
                <td>
                  <span
                    className={`px-2 py-1 text-white text-sm rounded ${
                      item.status === "Verified"
                        ? "bg-yellow-700 font-semibold"
                        : item.status === "Rejected"
                        ? "bg-red-900"
                        : "bg-yellow-600"
                    }`}
                  >
                    {item.status || "Pending"}
                  </span>
                </td>
                <td className="flex gap-2 justify-center">
                  {item.status !== "Verified" && item.status !== "Rejected" && (
                    <>
                      <button
                        onClick={() => verifyMutation.mutate(item._id)}
                        className="bg-yellow-800 text-white px-3 py-1 rounded"
                      >
                        Verify
                      </button>
                      <button
                        onClick={() => rejectMutation.mutate(item._id)}
                        className="bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
