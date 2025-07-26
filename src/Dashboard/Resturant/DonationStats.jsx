// DonationStatistics.jsx (inside restaurant dashboard)
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { ImSpinner9 } from "react-icons/im";
const DonationStatistics = () => {
  const { user } = useAuth();
  const axios = useAxiosSecure();

  const { data: stats = [], isLoading } = useQuery({
    queryKey: ["donation-stats", user?.email],
    queryFn: async () => {
      const res = await axios.get(`/restaurant/donation-stats?email=${user?.email}`);
      return res.data;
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
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Donation Type Statistics</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={stats}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="type" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="quantity" fill="#b45309
" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonationStatistics;
