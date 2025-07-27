import { useParams, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { ImSpinner9 } from 'react-icons/im';
import Swal from 'sweetalert2';

const UpdateDonation = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { register, handleSubmit, setValue } = useForm();

  const { data: donation, isLoading } = useQuery({
    queryKey: ['donation', id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/donations/${id}`);
      const data = res.data;
      
      setValue('title', data.title);
      setValue('foodType', data.foodType);
      setValue('quantity', data.quantity);
      setValue('pickupStart', data.pickupStart?.slice(0, 16)); // for datetime-local
      setValue('pickupEnd', data.pickupEnd?.slice(0, 16));
      setValue('location', data.location);
      setValue('restaurantName', data.restaurantName || '');
      setValue('email', data.
restaurantEmail || '');
      return data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (formData) => {
      const res = await axiosSecure.patch(`/donations/${id}`, formData);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire('Updated!', 'Donation updated successfully.', 'success');
      queryClient.invalidateQueries(['my-donations']);
      navigate('/dashboard/my-donations');
    },
    onError: () => {
      Swal.fire('Error', 'Failed to update donation.', 'error');
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 shadow-lg bg-white rounded text-yellow-700">
      <h2 className="text-2xl font-bold mb-4">Update Donation</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Restaurant Name (readonly) */}
        <div>
          <label className="block mb-1">Restaurant Name</label>
          <input
            {...register('restaurantName')}
            className="input input-bordered w-full border-yellow-700 bg-gray-100"
            readOnly
          />
        </div>

        {/* Email (readonly) */}
        <div>
          <label className="block mb-1">Email</label>
          <input
            {...register('email')}
            className="input input-bordered w-full border-yellow-700 bg-gray-100"
            readOnly
          />
        </div>

        {/* Editable Fields */}
        <div>
          <label className="block mb-1">Title</label>
          <input {...register('title')} className="input input-bordered w-full border-yellow-700" />
        </div>
        <div>
          <label className="block mb-1">Food Type</label>
          <input {...register('foodType')} className="input input-bordered w-full border-yellow-700" />
        </div>
        <div>
          <label className="block mb-1">Quantity</label>
          <input type="number" {...register('quantity')} className="input input-bordered w-full border-yellow-700" />
        </div>
        <div>
          <label className="block mb-1">Pickup Start</label>
          <input type="datetime-local" {...register('pickupStart')} className="input input-bordered w-full border-yellow-700" />
        </div>
        <div>
          <label className="block mb-1">Pickup End</label>
          <input type="datetime-local" {...register('pickupEnd')} className="input input-bordered w-full border-yellow-700" />
        </div>
        <div>
          <label className="block mb-1">Location</label>
          <input {...register('location')} className="input input-bordered w-full border-yellow-700" />
        </div>
        <button type="submit" className="btn bg-yellow-700 text-white w-full mt-4" disabled={mutation.isLoading}>
          {mutation.isLoading ? <ImSpinner9 className="animate-spin" /> : 'Update Donation'}
        </button>
      </form>
    </div>
  );
};

export default UpdateDonation;
