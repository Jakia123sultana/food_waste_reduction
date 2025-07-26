import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  FaSearch,
  FaUserShield,
  FaUserTimes,
  FaUserAlt,
} from "react-icons/fa";
import Swal from "sweetalert2";
import { ImSpinner9 } from "react-icons/im";
import { motion } from "framer-motion";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [emailQuery, setEmailQuery] = useState("");

  // Fetch users filtered by email query
  const {
    data: users = [],
    refetch,
    isFetching,
    isLoading,
  } = useQuery({
    queryKey: ["searchedUsers", emailQuery],
    enabled: !!emailQuery,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/search?email=${emailQuery}`);
      return res.data;
    },
  });

  // Mutation to update user role
  const { mutateAsync: updateRole } = useMutation({
    mutationFn: async ({ id, role }) =>
      await axiosSecure.patch(`/users/${id}/role`, { role }),
    onSuccess: () => {
      refetch();
    },
  });

  // Mutation to delete user
  const { mutateAsync: deleteUser } = useMutation({
    mutationFn: async (id) => await axiosSecure.delete(`/users/${id}`),
    onSuccess: () => {
      refetch();
      Swal.fire("Deleted!", "User has been deleted.", "success");
    },
  });

  // Confirm and change role handler
  const handleRoleChange = async (id, currentRole, newRole) => {
    const action =
      newRole === "admin"
        ? "Make Admin"
        : newRole === "restaurant"
        ? "Make Restaurant"
        : newRole === "charity"
        ? "Make Charity"
        : "Change Role";

    const confirm = await Swal.fire({
      title: `${action}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      await updateRole({ id, role: newRole });
      Swal.fire("Success", `${action} successful`, "success");
    } catch (error) {
      console.log(error);
      Swal.fire("Error", "Failed to update user role", "error");
    }
  };

  // Confirm and delete user handler
  const handleDeleteUser = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete user?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteUser(id);
    } catch (error) {
      console.log(error);
      Swal.fire("Error", "Failed to delete user", "error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4 text-yellow-700">
        Manage Users
      </h2>

      <div className="flex gap-2 mb-6 items-center">
        <FaSearch className="text-yellow-700 size-6" />
        <input
          type="text"
          className="input input-bordered border-yellow-700 border-2 text-yellow-700 w-full max-w-md"
          placeholder="Search user by email"
          value={emailQuery}
          onChange={(e) => setEmailQuery(e.target.value)}
        />
      </div>

      {isLoading && emailQuery && (
        <div className="flex justify-center items-center h-[30vh]">
          <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
        </div>
      )}

      {isFetching && (
        <div className="flex justify-center mb-4">
          <ImSpinner9 className="animate-spin text-xl text-yellow-600" />
        </div>
      )}

      {!isFetching && users.length === 0 && emailQuery && (
        <p className="text-gray-500">No users found.</p>
      )}

      {users.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-x-auto"
        >
          <table className="table w-full table-zebra">
            <thead className="bg-yellow-700 text-white">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.displayName || "N/A"}</td>
                  <td>{u.email}</td>
                  <td className="capitalize">{u.role || "user"}</td>
                  <td className="flex flex-wrap gap-2">
                    {u.role !== "admin" && (
                      <button
                        onClick={() => handleRoleChange(u._id, u.role, "admin")}
                        className="btn btn-sm bg-yellow-700 text-white flex items-center gap-1"
                      >
                        <FaUserShield /> Admin
                      </button>
                    )}
                    {u.role !== "restaurant" && (
                      <button
                        onClick={() =>
                          handleRoleChange(u._id, u.role, "restaurant")
                        }
                        className="btn btn-sm bg-black text-white flex items-center gap-1"
                      >
                        <FaUserAlt /> Restaurant
                      </button>
                    )}
                    {u.role !== "charity" && (
                      <button
                        onClick={() =>
                          handleRoleChange(u._id, u.role, "charity")
                        }
                        className="btn btn-sm bg-gray-800 text-white flex items-center gap-1"
                      >
                        <FaUserAlt /> Charity
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="btn btn-sm bg-red-700 text-white flex items-center gap-1"
                    >
                      <FaUserTimes /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
};

export default ManageUsers;
