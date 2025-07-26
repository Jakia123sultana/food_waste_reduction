import { useQuery, useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { ImSpinner9 } from "react-icons/im";
import { motion, AnimatePresence } from "framer-motion";

const ManageRequests = () => {
  const axios = useAxiosSecure();

  const { data: requests = [], isLoading, refetch } = useQuery({
    queryKey: ["all-charity-requests"],
    queryFn: async () => {
      const res = await axios.get("charity/requests");
      return res.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => axios.delete(`/charity/requests/${id}`),
    onSuccess: () => {
      refetch();
      Swal.fire("Deleted!", "Request has been removed.", "success");
    },
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="text-yellow-600 text-5xl animate-spin" />
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-yellow-700 uppercase mb-6">
        Manage Charity Requests
      </h2>

      {requests.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No charity requests found.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow">
          <table className="table table-zebra w-full min-w-[700px]">
            <thead className="bg-yellow-700 text-white">
              <tr>
                <th>#</th>
                <th>Donation Title</th>
                <th>Charity Name</th>
                <th>Email</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {requests.map((r, index) => (
                  <motion.tr
                    key={r._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="hover:bg-yellow-50"
                  >
                    <td>{index + 1}</td>
                    <td>{r.donationTitle}</td>
                    <td>{r.charityName}</td>
                    <td>{r.charityEmail}</td>
                    <td>{r.description}</td>
                    <td>
                      <button
                        onClick={() => {
                          Swal.fire({
                            title: "Are you sure?",
                            text: "This request will be permanently deleted.",
                            icon: "warning",
                            showCancelButton: true,
                            confirmButtonColor: "#d33",
                            cancelButtonColor: "#3085d6",
                            confirmButtonText: "Yes, delete it!",
                          }).then((result) => {
                            if (result.isConfirmed) {
                              deleteMutation.mutate(r._id);
                            }
                          });
                        }}
                        className="btn btn-sm bg-red-600 text-white hover:bg-red-800"
                      >
                        Delete
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageRequests;
