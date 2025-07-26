// import React, { useState, useEffect } from 'react';
// import { useForm } from 'react-hook-form';
// import useAuth from '../../hooks/useAuth';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
// import axios from 'axios';

// const AddDonation = () => {
//   const { user } = useAuth(); // Get current user
//   const axiosInstance = useAxiosSecure();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     setValue
//   } = useForm();

//   const [imageUploading, setImageUploading] = useState(false);
//   const [imageURL, setImageURL] = useState('');

//   useEffect(() => {
//     if (user) {
//       setValue('restaurantName', user.displayName || '');
//       setValue('restaurantEmail', user.email || '');
//     }
//   }, [user, setValue]);

//   const handleImageUpload = async (e) => {
//     const image = e.target.files[0];
//     if (!image) return;
//     setImageUploading(true);

//     const formData = new FormData();
//     formData.append('image', image);

//     const uploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`;

//     try {
//       const res = await axios.post(uploadUrl, formData);
//       setImageURL(res.data.data.url);
//     } catch (err) {
//       console.error('Image upload failed:', err);
//       alert('Image upload failed.');
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   const onSubmit = async (data) => {
//     if (!imageURL) {
//       alert('Please upload an image before submitting');
//       return;
//     }
//   const donation = {
//   title: data.title,
//   foodType: data.foodType,
//   quantity: parseInt(data.quantity),
//   pickupStart: data.pickupStart,
//   pickupEnd: data.pickupEnd,
//   restaurantName: data.restaurantName,
//   restaurantEmail: data.restaurantEmail,
//   location: data.location,
//   imageURL,
//   status: "Pending",
//   createdAt: new Date()
// };

//     try {
//       const res = await axiosInstance.post('/donations',donation
//         //  {
//         // ...data,
//         // imageURL,
//       // }
//     );
//       console.log('Donation added:', res.data);
//       alert('Donation added successfully!');
//     } catch (err) {
//       console.error('Error adding donation:', err);
//       alert('Failed to add donation.');
//     }
//   };

//   return (
//     <div className='flex justify-center'>
//     <div className="card bg-base-100 w-full max-w-lg shadow-xl p-6 text-yellow-700">
//       <h2 className="text-3xl font-bold mb-4 text-yellow-700 ">Add Donation</h2>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <label className="label text-yellow-700 ">Title *</label>
//         <input
//           type="text"
//           placeholder="Donation Title"
//           {...register('title', { required: true })}
//           className="input input-bordered w-full mb-3 text-yellow-700 border-yellow-700  "
//         />
//         {errors.title && <p className="text-red-500">Title is required</p>}

//         <label className="label text-yellow-700">Food Type *</label>
//         <input
//           type="text "
//           placeholder="e.g. Fruits, Bread, Veggies"
//           {...register('foodType', { required: true })}
//           className="input input-bordered w-full mb-3 text-yellow-700 border-yellow-700"
//         />
//         {errors.foodType && <p className="text-red-500">Food type is required</p>}

//         <label className="label text-yellow-700">Quantity *</label>
//         <input
//           type="number"
//           min="1"
//           placeholder="Quantity (e.g. 10 boxes)"
//           {...register('quantity', { required: true, min: 1 })}
//           className="input input-bordered w-full mb-3 border-yellow-700"
//         />
//         {errors.quantity && <p className="text-red-500">Quantity is required and must be at least 1</p>}

//         <label className="label text-yellow-700">Pickup Start Time *</label>
//         <input
//           type="datetime-local"
//           {...register('pickupStart', { required: true })}
//           className="input input-bordered w-full mb-3 border-yellow-700"
//         />
//         {errors.pickupStart && <p className="text-red-500">Pickup start time is required</p>}

//         <label className="label text-yellow-700">Pickup End Time *</label>
//         <input
//           type="datetime-local"
//           {...register('pickupEnd', { required: true })}
//           className="input input-bordered w-full mb-3 border-yellow-700"
//         />
//         {errors.pickupEnd && <p className="text-red-500">Pickup end time is required</p>}

//         <label className="label text-yellow-700">Restaurant Name *</label>
//         <input
//           type="text"
//           placeholder="Restaurant Name"
//           {...register('restaurantName', { required: true })}
//           className="input input-bordered w-full mb-3 border-yellow-700"
//           readOnly
//         />
//         {errors.restaurantName && <p className="text-red-500">Restaurant name is required</p>}

//         <label className="label text-yellow-700">Restaurant Email *</label>
//         <input
//           type="email"
//           placeholder="Restaurant Email"
//           {...register('restaurantEmail', { required: true })}
//           className="input input-bordered w-full mb-3 border-yellow-700"
//           readOnly
//         />
//         {errors.restaurantEmail && <p className="text-red-500">Restaurant email is required</p>}

//         <label className="label text-yellow-700">Location *</label>
//         <input
//           type="text"
//           placeholder="Pickup Location"
//           {...register('location', { required: true })}
//           className="input input-bordered w-full mb-3 border-yellow-700"
//         />
//         {errors.location && <p className="text-red-500">Location is required</p>}

//         <label className="label text-yellow-700">Donation Image *</label>
//         <input
//           type="file"
//           accept="image/*"
//           onChange={handleImageUpload}
//           className="file-input file-input-bordered w-full mb-3 border-yellow-700"
//         />
//         {imageUploading && <p className="text-yellow-500">Uploading image...</p>}
//         {imageURL && <img src={imageURL} alt="Donation" className="mb-3 max-h-48 rounded" />}

//         <button
//           type="submit"
//           className="btn bg-yellow-700 text-white mt-4 w-full text-center"
//           disabled={imageUploading}
//         >
//           Add Donation
//         </button>
//       </form>
//     </div>
//     </div>
//   );
// };

// export default AddDonation;

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddDonation = () => {
  const { user } = useAuth();
  const axiosInstance = useAxiosSecure();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm();

  const [imageUploading, setImageUploading] = useState(false);
  const [imageURL, setImageURL] = useState('');

  useEffect(() => {
    if (user) {
      setValue('restaurantName', user.displayName || '');
      setValue('restaurantEmail', user.email || '');
    }
  }, [user, setValue]);

  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    if (!image) return;
    setImageUploading(true);

    const formData = new FormData();
    formData.append('image', image);

    const uploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`;

    try {
      const res = await axios.post(uploadUrl, formData);
      setImageURL(res.data.data.url);
      Swal.fire({
        icon: 'success',
        title: 'Image uploaded!',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      console.error('Image upload failed:', err);
      Swal.fire({
        icon: 'error',
        title: 'Image upload failed!',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
      });
    } finally {
      setImageUploading(false);
    }
  };

  const onSubmit = async (data) => {
    if (!imageURL) {
      Swal.fire({
        icon: 'warning',
        title: 'Please upload an image before submitting!',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    const donation = {
      title: data.title,
      foodType: data.foodType,
      quantity: parseInt(data.quantity),
      pickupStart: data.pickupStart,
      pickupEnd: data.pickupEnd,
      restaurantName: data.restaurantName,
      restaurantEmail: data.restaurantEmail,
      location: data.location,
      imageURL,
      status: 'Pending',
      createdAt: new Date()
    };

    try {
      const res = await axiosInstance.post('/donations', donation);
      console.log('Donation added:', res.data);
      Swal.fire({
        icon: 'success',
        title: 'Donation added successfully!',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
      });
    } catch (err) {
      console.error('Error adding donation:', err);
      Swal.fire({
        icon: 'error',
        title: 'Failed to add donation.',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  return (
    <div className='flex justify-center'>
      <div className="card bg-base-100 w-full max-w-lg shadow-xl p-6 text-yellow-700">
        <h2 className="text-3xl font-bold mb-4 text-yellow-700">Add Donation</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="label text-yellow-700">Title *</label>
          <input
            type="text"
            placeholder="Donation Title"
            {...register('title', { required: true })}
            className="input input-bordered w-full mb-3 text-yellow-700 border-yellow-700"
          />
          {errors.title && <p className="text-red-500">Title is required</p>}

          <label className="label text-yellow-700">Food Type *</label>
          <input
            type="text"
            placeholder="e.g. Fruits, Bread, Veggies"
            {...register('foodType', { required: true })}
            className="input input-bordered w-full mb-3 text-yellow-700 border-yellow-700"
          />
          {errors.foodType && <p className="text-red-500">Food type is required</p>}

          <label className="label text-yellow-700">Quantity *</label>
          <input
            type="number"
            min="1"
            placeholder="Quantity (e.g. 10 boxes)"
            {...register('quantity', { required: true, min: 1 })}
            className="input input-bordered w-full mb-3 border-yellow-700"
          />
          {errors.quantity && <p className="text-red-500">Quantity is required and must be at least 1</p>}

          <label className="label text-yellow-700">Pickup Start Time *</label>
          <input
            type="datetime-local"
            {...register('pickupStart', { required: true })}
            className="input input-bordered w-full mb-3 border-yellow-700"
          />
          {errors.pickupStart && <p className="text-red-500">Pickup start time is required</p>}

          <label className="label text-yellow-700">Pickup End Time *</label>
          <input
            type="datetime-local"
            {...register('pickupEnd', { required: true })}
            className="input input-bordered w-full mb-3 border-yellow-700"
          />
          {errors.pickupEnd && <p className="text-red-500">Pickup end time is required</p>}

          <label className="label text-yellow-700">Restaurant Name *</label>
          <input
            type="text"
            placeholder="Restaurant Name"
            {...register('restaurantName', { required: true })}
            className="input input-bordered w-full mb-3 border-yellow-700"
            readOnly
          />
          {errors.restaurantName && <p className="text-red-500">Restaurant name is required</p>}

          <label className="label text-yellow-700">Restaurant Email *</label>
          <input
            type="email"
            placeholder="Restaurant Email"
            {...register('restaurantEmail', { required: true })}
            className="input input-bordered w-full mb-3 border-yellow-700"
            readOnly
          />
          {errors.restaurantEmail && <p className="text-red-500">Restaurant email is required</p>}

          <label className="label text-yellow-700">Location *</label>
          <input
            type="text"
            placeholder="Pickup Location"
            {...register('location', { required: true })}
            className="input input-bordered w-full mb-3 border-yellow-700"
          />
          {errors.location && <p className="text-red-500">Location is required</p>}

          <label className="label text-yellow-700">Donation Image *</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input file-input-bordered w-full mb-3 border-yellow-700"
          />
          {imageUploading && <p className="text-yellow-500">Uploading image...</p>}
          {imageURL && <img src={imageURL} alt="Donation" className="mb-3 max-h-48 rounded" />}

          <button
            type="submit"
            className="btn bg-yellow-700 text-white mt-4 w-full text-center"
            disabled={imageUploading}
          >
            Add Donation
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDonation;

