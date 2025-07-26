import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import Swal from 'sweetalert2';
import { ImSpinner9 } from "react-icons/im";
export default function Favorites() {
  const axios = useAxiosSecure();
  const { user } = useAuth();
 
  const { data: favorites = [], refetch ,isLoading} = useQuery({
    queryKey: ['favorites', user?.email],
    queryFn: async () => {
      const res = await axios.get(`/favorites?email=${user.email}`);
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

  const handleRemove = async (id) => {
    const res = await axios.delete(`/favorites/${id}`);
    if (res.data.deletedCount > 0) {
      Swal.fire({
        icon: 'success',
        title: 'Removed!',
        text: 'Favorite donation has been removed.',
      });
      refetch();
    }
  };

  return (
    <div className='my-12 mx-4 lg:mx-20'>
      <h1 className='text-3xl font-bold text-center mb-10'>My Favorites</h1>

      {favorites.length === 0 ? (
        <p className='text-center text-lg text-gray-500'>You haven't saved any favorite donations yet.</p>
      ) : (
        <div className='grid gap-6'>
          {favorites.map((fav) => (
            <motion.div
              key={fav._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='p-6 rounded-xl shadow-lg border border-gray-200 bg-white'
            >
              <div className='flex flex-col lg:flex-row gap-8'>
                <img
                  src={fav.donation.imageURL}
                  alt={fav.title}
                  className='w-full lg:w-64 h-40 object-cover rounded-md'
                />
                <div className='flex-1 space-y-2'>
                  <h2 className='text-2xl font-bold text-yellow-700'>{fav.donation.title}</h2>
                  <p className='text-gray-600 font-medium'>
                    {fav.donation.restaurantName} — {fav.donation.location}
                  </p>
                  <p className='text-gray-700 font-medium'>Quantity: {fav.donation.quantity}</p>

                  <p className='flex items-center gap-2 font-semibold'>
                    Status:
                    {fav.donation.status === 'Verified' && (
                      <span className='text-green-600 flex items-center gap-1'>
                        <CheckCircle className='w-5 h-5' /> Verified
                      </span>
                    )}
                    {fav.donation.status === 'Pending' && (
                      <span className='text-yellow-600 flex items-center gap-1'>
                        <Clock className='w-5 h-5' /> Pending
                      </span>
                    )}
                    {fav.donation.status === 'Rejected' && (
                      <span className='text-red-600 flex items-center gap-1'>
                        <XCircle className='w-5 h-5' /> Rejected
                      </span>
                    )}
                  </p>

                  <div className='flex gap-3 mt-4'>
                    <Link
                      to={`/donation/${fav.donationId}`}
                      className='btn bg-yellow-700 text-white hover:bg-yellow-800 px-6 rounded'
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleRemove(fav._id)}
                      className='btn bg-black text-white hover:bg-gray-800 px-6 rounded'
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
