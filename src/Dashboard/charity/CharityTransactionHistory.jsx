import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../Provider/AuthContext";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { ImSpinner9 } from "react-icons/im";
export default function CharityTransactionHistory() {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data: transactions = [], isLoading, error } = useQuery({
    queryKey: ["charity-transactions", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/charity-transactions?email=${user.email}`);
      return Array.isArray(res.data) ? res.data : [];
    },
  });

    if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }
  if (error) return <p className="p-4 text-red-500">Failed to load transactions</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4 text-yellow-600">Transaction History</h2>

      {transactions.length === 0 ? (
        <p className="text-yellow-700">No transaction history available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full text-left border">
            <thead className="bg-yellow-700 text-white">
              <tr>
                <th>Transaction ID</th>
                <th>Amount ($)</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id} className="border-t">
                  <td className="font-semibold">{tx.transactionId}</td>
                  <td className="font-semibold">{(tx.amount / 100).toFixed(2)}</td>
                  <td className="font-semibold">
                    {new Date(tx.date).toLocaleDateString()}
                  </td>
                  <td className="font-semibold">
                    <span
                      className={`px-2 py-1 rounded-full text-sm ${
                        tx.status === "Approved"
                          ? "bg-green-100 text-green-600"
                          : tx.status === "Rejected"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-black-700"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
