import { useQuery } from '@tanstack/react-query';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { ImSpinner9 } from "react-icons/im";

const CharityProfile = () => {
  const { user } = useAuth();
  const axiosInstance = useAxiosSecure();

  const { data: charity, isLoading, error } = useQuery({
    queryKey: ['charityProfile', user?.email],
    queryFn: async () => {
      const res = await axiosInstance.get(`/charity/profile?email=${user.email}`);
      console.log(res.data)
      return res.data;
    },
    enabled: !!user?.email,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }
  if (error) return <div>Error fetching profile</div>;

  return (
     <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg mt-6">
      <div className="flex items-center gap-4">
        <img src={charity.photoURL || "/default-avatar.png"} alt="User" className="w-24 h-24 rounded-full" />
        <div>
          <h2 className="text-2xl text-yellow-700 font-bold pb-4">{charity.displayName || "Unnamed User"}</h2>
          {charity.role && charity.role !== "user" && (
            <span className="text-sm bg-yellow-700 text-white px-4 py-2 rounded-full font-semibold">{charity.role}</span>
          )}
        </div>
      </div>
      <div className="mt-4 space-y-2 text-gray-700">
        <p><strong>Email:</strong> {charity.email}</p>
        {charity.contactInfo && <p><strong>Contact:</strong> {charity.contactInfo}</p>}
        {charity.joinedDate && <p><strong>Joined:</strong> {new Date(charity.joinedDate).toLocaleDateString()}</p>}
      </div>
    </div>
  );
};

export default CharityProfile;
