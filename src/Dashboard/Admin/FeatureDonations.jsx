import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useNavigate } from "react-router";
import { ImSpinner9 } from "react-icons/im";
import { motion, AnimatePresence } from "framer-motion";

export default function FeatureDonations() {
  const axiosInstance = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // ✅ Fetch all verified donations
  const { data: donations = [], isLoading } = useQuery({
    queryKey: ["verified-donations"],
    queryFn: async () => {
      const res = await axiosInstance.get("/donations/verified");
      return res.data;
    },
  });

  // ✅ Feature mutation
  const featureMutation = useMutation({
    mutationFn: (id) => axiosInstance.patch(`/donations/feature/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["verified-donations"]);
      Swal.fire(
        "Featured!",
        "Donation has been added to homepage.",
        "success"
      ).then(() => {
        navigate("/"); // ✅ Redirect to home after success
      });
    },
  });



  if (isLoading)
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="text-yellow-600 text-5xl animate-spin" />
      </div>
    );

  return (
    <div className="px-4 py-6">
      <h2 className="text-2xl font-bold mb-6 text-yellow-700">
        Feature Donations
      </h2>
      <div className="overflow-x-auto rounded shadow">
        <table className="table w-full min-w-[600px] ">
          <thead className="bg-yellow-700 text-white">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Title</th>
              <th>Type</th>
              <th>Restaurant</th>
              <th>Feature</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {donations.map((item, index) => (
                <motion.tr
                  key={item._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="hover:bg-yellow-50"
                >
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={item.imageURL}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td>{item.title}</td>
                  <td>{item.foodType}</td>
                  <td>{item.restaurantName}</td>
                  <td>
                    <button
                      onClick={() => featureMutation.mutate(item._id)}
                      className="bg-yellow-700 hover:bg-yellow-800 text-white px-3 py-1 rounded transition duration-200"
                    >
                      Feature
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
