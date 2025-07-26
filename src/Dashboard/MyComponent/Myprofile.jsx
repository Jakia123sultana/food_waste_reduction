import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { ImSpinner9 } from "react-icons/im";
import { motion } from "framer-motion";
import { AuthContext } from "../../Provider/AuthContext";
import useAxios from "../../hooks/useAxios";

export default function MyProfile() {
  const { user } = useContext(AuthContext);
  const axiosInstance = useAxios();

  const { data: profile = {}, isLoading } = useQuery({
    queryKey: ["profile", user?.email],
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-700" />
      </div>
    );
  }

  return (
    <motion.div
      className="max-w-2xl mx-auto bg-yellow-50 text-yellow-500 rounded-2xl shadow-lg mt-6 py-14 flex justify-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div>
        <div className="flex items-center gap-6">
          <img
            src={profile.photoURL || "/default-avatar.png"}
            alt="User"
            className="w-24 h-24 rounded-full"
          />
          <div>
            <h2 className="text-2xl font-bold mb-4">
              {profile.displayName || "Unnamed User"}
            </h2>
            {profile.role && profile.role !== "user" && (
              <span className="text-sm font-semibold mt-8 text-white px-4 py-2 bg-black rounded-full">
                {profile.role}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 space-y-2 text-black">
          <p>
            <strong>Email:</strong> {profile.email}
          </p>
          {profile.contactInfo && (
            <p>
              <strong>Contact:</strong> {profile.contactInfo}
            </p>
          )}
          {profile.joinedDate && (
            <p>
              <strong>Joined:</strong>{" "}
              {new Date(profile.joinedDate).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
