import {useQuery, useMutation} from "@tanstack/react-query";
import {FaCheck, FaTimes} from "react-icons/fa";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ManageRoleRequests = () => {
  const axiosSecure = useAxiosSecure();

  const {data: requests = [], refetch} = useQuery({
    queryKey: ["charityRoleRequests"],
    queryFn: async () => {
      const res = await axiosSecure.get("/charity-role-requests");
      return res.data;
    },
  });

  const {mutateAsync: handleDecision} = useMutation({
    mutationFn: async ({id, email, action}) => {
      const res = await axiosSecure.patch(`/charity-role-requests/${id}`, {
        action,
        email,
      });
      return res.data;
    },
    onSuccess: () => {
      refetch();
    },
  });

  const handleAction = async (request, action) => {
    const confirm = await Swal.fire({
      title: `${action} this request?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
    });

    if (!confirm.isConfirmed) return;

    try {
      await handleDecision({
        id: request._id,
        email: request.email,
        action,
      });
      toast.success(`Request ${action}ed successfully`);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Manage Role Requests</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className=" bg-yellow-700 text-white">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Organization</th>
              <th>Mission</th>
              <th>Txn ID</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req._id}>
              <td>{req.name ? req.name : "N/A"}</td>

                <td>{req.email}</td>
                <td>{req.organizationName}</td>
                <td>{req.mission}</td>
                <td>{req.transactionId}</td>
                <td>
                  <span
                    className={`badge ${
                      req.status === "Approved"
                        ? "bg-yellow-700 text-white btn p-4"
                        : req.status === "Rejected"
                        ? "badge-error"
                        : "bg-gray-700 text-white p-4"
                    }`}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="space-x-2">
                  {req.status === "Pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAction(req, "approve")}
                        className="btn btn-sm bg-black text-white"
                      >
                        <FaCheck /> Approve
                      </button>
                      <button
                        onClick={() => handleAction(req, "reject")}
                        className="btn btn-sm bg-red-700 text-white"
                      >
                        <FaTimes /> Rejected
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {requests.length === 0 && (
          <p className="mt-6 text-gray-500 text-center">No requests found.</p>
        )}
      </div>
    </div>
  );
};

export default ManageRoleRequests;
