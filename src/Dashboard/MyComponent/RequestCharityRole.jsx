// // import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
// import { useState } from 'react';

// import { toast } from 'react-toastify';
// import { useNavigate } from 'react-router';
// import useAxiosSecure from '../../hooks/useAxiosSecure';
// import useAuth from '../../hooks/useAuth';
// import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';

// export default function RequestCharityRole() {
//   const stripe = useStripe();
//   const elements = useElements();
//   const axiosSecure = useAxiosSecure
//   ();
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const [orgName, setOrgName] = useState('');
//   const [mission, setMission] = useState('');
//   const [loading, setLoading] = useState(false);
//   const amount = 25;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!stripe || !elements) return;

//     const card = elements.getElement(CardElement);
//     if (!card) return;

//     setLoading(true);

//     try {
//       // Check if request already exists
//       const { data: existing } = await axiosSecure.get(`/charity-requests/check?email=${user.email}`);
//       if (existing.exists) {
//         toast.warn('You already have a pending or approved request.');
//         setLoading(false);
//         return;
//       }

//       // Step 1: Create payment intent
//       const { data } = await axiosSecure.post('/create-payment-intent', { amount: amount * 100 });

//       const result = await stripe.confirmCardPayment(data.clientSecret, {
//         payment_method: {
//           card,
//           billing_details: {
//             name: user.displayName,
//             email: user.email,
//           },
//         },
//       });

//       if (result.error) {
//         toast.error(result.error.message);
//       } else if (result.paymentIntent.status === 'succeeded') {
//         const transactionId = result.paymentIntent.id;

//         // Step 2: Save Charity Request
//         await axiosSecure.post('/charity-requests', {
//           email: user.email,
//           name: user.displayName,
//           organizationName: orgName,
//           mission,
//           transactionId,
//           status: 'Pending',
//         });

//         // Step 3: Save Transaction
//         await axiosSecure.post('/transactions', {
//           email: user.email,
//           transactionId,
//           amount,
//           purpose: 'Charity Role Request',
//           date: new Date(),
//           status: 'Pending',
//         });

//         toast.success('Charity role requested successfully!');
//         navigate('/dashboard');
//       }
//     } catch (err) {
//       toast.error(err.message || 'Something went wrong');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="max-w-md bg-white shadow p-6 rounded space-y-4 mx-auto">
//       <h2 className="text-xl font-semibold text-yellow-700">Request Charity Role</h2>
//       <input type="text" value={user.displayName}  readOnly className="input input-bordered w-full border-yellow-700 text-yellow-700" />
//       <input type="email" value={user.email} readOnly className="input input-bordered w-full border-yellow-700 text-yellow-700" />
//       <input
//         type="text"
//         placeholder="Organization Name"
//         value={orgName}
//         onChange={(e) => setOrgName(e.target.value)}
//         required
//         className="input input-bordered border-yellow-700 text-yellow-700 w-full"
//       />
//       <textarea
//         placeholder="Mission Statement"
//         value={mission}
//         onChange={(e) => setMission(e.target.value)}
//         required
//         className="textarea textarea-bordered w-full border-yellow-700 text-yellow-700"
//       />
//       <CardElement className="p-2 border rounded border-yellow-700 text-yellow-700" />
//       <button type="submit" disabled={!stripe || loading} className="btn bg-yellow-700  text-white w-full">
//         Pay $25 & Request
//       </button>
//     </form>
//   );
// }  

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { ImSpinner9 } from 'react-icons/im';
import { motion } from 'framer-motion';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';
import 'react-toastify/dist/ReactToastify.css';

export default function RequestCharityRole() {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orgName, setOrgName] = useState('');
  const [mission, setMission] = useState('');
  const [loading, setLoading] = useState(false);
  const price = 25;
  const amount = price * 100 ;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setLoading(true);

    try {
      const { data: existing } = await axiosSecure.get(`/charity-requests/check?email=${user.email}`);
      if (existing.exists) {
        toast.warn('You already have a pending or approved request.');
        setLoading(false);
        return;
      }

      const { data } = await axiosSecure.post('/create-payment-intent', { amount: amount * 100 });

      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: user.displayName,
            email: user.email,
          },
        },
      });

      if (result.error) {
        toast.error(result.error.message);
      } else if (result.paymentIntent.status === 'succeeded') {
        const transactionId = result.paymentIntent.id;

        await axiosSecure.post('/charity-requests', {
          email: user.email,
          name: user.displayName,
          organizationName: orgName,
          mission,
          transactionId,
          status: 'Pending',
        });

        await axiosSecure.post('/transactions', {
          email: user.email,
          transactionId,
          amount,
          purpose: 'Charity Role Request',
          date: new Date(),
          status: 'Pending',
        });

        toast.success('Charity role requested successfully!');
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="max-w-lg w-full bg-white shadow-lg p-6 md:p-8 rounded-xl mx-auto mt-10 space-y-4 border border-yellow-100"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <h2 className="text-2xl font-semibold text-yellow-700 text-center">Request Charity Role</h2>

      <input
        type="text"
        value={user.displayName}
        readOnly
        className="input input-bordered w-full border-yellow-700 text-yellow-700"
      />
      <input
        type="email"
        value={user.email}
        readOnly
        className="input input-bordered w-full border-yellow-700 text-yellow-700"
      />
      <input
        type="text"
        placeholder="Organization Name"
        value={orgName}
        onChange={(e) => setOrgName(e.target.value)}
        required
        className="input input-bordered w-full border-yellow-700 text-yellow-700"
      />
      <textarea
        placeholder="Mission Statement"
        value={mission}
        onChange={(e) => setMission(e.target.value)}
        required
        className="textarea textarea-bordered w-full border-yellow-700 text-yellow-700"
      />
      <CardElement className="p-2 border rounded-md border-yellow-700 text-yellow-700" />

      <button
        type="submit"
        disabled={!stripe || loading}
        className="btn bg-yellow-700 text-white w-full mt-2"
      >
        {loading ? (
          <ImSpinner9 className="animate-spin text-xl mx-auto" />
        ) : (
          `Pay $${amount} & Request`
        )}
      </button>
    </motion.form>
  );
}
