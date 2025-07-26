// // import { useQuery, useMutation } from "@tanstack/react-query";
// // import useAuth from "../../hooks/useAuth";
// // import useAxiosSecure from "../../hooks/useAxiosSecure";
// // import { ImSpinner9 } from "react-icons/im";
// // const MyPickups = () => {
// //   const { user } = useAuth();

// //   const axios = useAxiosSecure();

// //   // Fetch accepted pickups
// //   const { data: pickups = [], refetch ,isLoading} = useQuery({
// //     queryKey: ["charity-pickups", user.email],
// //     queryFn: () =>
// //       axios
// //         .get(`/charity/${(user.email)}/pickups`)
// //         .then(res => res.data),
// //   });

// //   // Mutation to confirm pickup
// //   const confirmPickup = useMutation({
// //     mutationFn: id =>
// //       axios.patch(`/charity/pickups/${id}/confirm`),
// //     onSuccess: () => refetch(),
// //   });
// //   if (isLoading) {
// //     return (
// //       <div className="flex justify-center items-center h-[50vh]">
// //         <ImSpinner9 className="animate-spin text-4xl text-yellow-600" />
// //       </div>
// //     );
// //   }
// //   return (
// //     <>
// //      <h1  className="text-yellow-700 font-bold text-2xl mt-14 ml-14 mb-8">My PickUps</h1>
// //     <div className=" grid gap-4 grid-cols-1 md:grid-cols-2 ml-12">
     
// //       {pickups.map(p => (
// //         <div key={p._id} className=" p-4 rounded shadow">
// //           <h2 className="text-xl font-bold">{p.title}</h2>
// //           <p><b>Restaurant:</b> {p.restaurantName} — {p.location}</p>
// //           <p><b>Food:</b> {p.foodType}</p>
// //           <p><b>Quantity:</b> {p.quantity}</p>
// //           <p><b>Pickup Time:</b> {p.pickupTime}</p>
// //           <p><b>Status:</b> {p.status === "Picked Up" ? "Picked Up" : "Assigned"}</p>
// //           {p.status === "Accepted" && (
// //             <button
// //               onClick={() => confirmPickup.mutate(p._id)}
// //               className="mt-2 px-4 py-2 bg-yellow-700 text-white rounded"
// //             >
// //               Confirm Pickup
// //             </button>
// //           )}
// //         </div>
// //       ))}
// //     </div>
// //     </>
// //   );
// // };

// // export default MyPickups;
// import { useQuery, useMutation } from "@tanstack/react-query";
// import { ImSpinner9 } from "react-icons/im";
// import { FaBoxOpen, FaUtensils, FaMapMarkerAlt, FaClock, FaCheckCircle, FaWeight } from "react-icons/fa";

// import useAuth from "../../hooks/useAuth";
// import useAxiosSecure from "../../hooks/useAxiosSecure";

// const MyPickups = () => {
//   const { user } = useAuth();
//   const axios = useAxiosSecure();

//   // Fetch accepted pickups
//   const { data: pickups = [], refetch, isLoading } = useQuery({
//     queryKey: ["charity-pickups", user?.email],
//     queryFn: () =>
//       axios.get(`/charity/${user?.email}/pickups`).then((res) => res.data),
//   });

//   // Mutation to confirm pickup
//   const confirmPickup = useMutation({
//     mutationFn: (id) => axios.patch(`/charity/pickups/${id}/confirm`),
//     onSuccess: () => refetch(),
//   });

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <ImSpinner9 className="animate-spin text-5xl text-yellow-600" />
//       </div>
//     );
//   }

//   return (
//     <>
//       <h1 className="text-yellow-700 font-bold text-2xl mt-14 mb-8 flex items-center gap-2 ml-4 md:ml-14">
//         <FaBoxOpen className="text-3xl" /> My Pickups
//       </h1>

//       <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 px-4 md:px-14 mb-12">
//         {pickups.map((p) => (
//           <div
//             key={p._id}
//             className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
//           >
//             <img src={p.photo} alt="" srcset="" className="w-full h-60" />
//             <h2 className="text-2xl font-bold text-yellow-800 mb-4 mt-4">{p.title}</h2>

//             <div className="space-y-2 text-gray-700">
//               <p className="flex items-center gap-2">
//                 <FaMapMarkerAlt className="text-yellow-600" />
//                 <span><b>Restaurant:</b> {p.restaurantName} — {p.location}</span>
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaUtensils className="text-yellow-600" />
//                 <span><b>Food:</b> {p.foodType}</span>
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaWeight className="text-yellow-600" />
//                 <span><b>Quantity:</b> {p.quantity}</span>
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaClock className="text-yellow-600" />
//                 <span><b>Pickup Time:</b> {p.pickupTime}</span>
//               </p>
//               <p className="flex items-center gap-2">
//                 <FaCheckCircle className={`text-yellow-600`} />
//                 <span><b>Status:</b> {p.status === "Picked Up" ? "Picked Up" : "Assigned"}</span>
//               </p>
//             </div>

//             {p.status === "Accepted" && (
//               <button
//                 onClick={() => confirmPickup.mutate(p._id)}
//                 className="mt-6 w-full bg-yellow-700 hover:bg-yellow-800 text-white py-2 rounded-lg font-medium transition"
//               >
//                 Confirm Pickup
//               </button>
//             )}
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default MyPickups; 
import { useQuery, useMutation } from "@tanstack/react-query";
import { ImSpinner9 } from "react-icons/im";
import {
  FaBoxOpen,
  FaUtensils,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaWeight,
} from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const MyPickups = () => {
  const { user } = useAuth();
  const axios = useAxiosSecure();

  const { data: pickups = [], refetch, isLoading } = useQuery({
    queryKey: ["charity-pickups", user?.email],
    queryFn: () =>
      axios.get(`/charity/${user?.email}/pickups`).then((res) => res.data),
  });

  const confirmPickup = useMutation({
    mutationFn: (id) => axios.patch(`/charity/pickups/${id}/confirm`),
    onSuccess: () => refetch(),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <ImSpinner9 className="animate-spin text-5xl text-yellow-600" />
      </div>
    );
  }

  return (
    <>
      <h1 className="text-yellow-700 font-bold text-2xl mt-6 mb-8 flex items-center gap-2 ml-4 md:ml-14">
        <FaBoxOpen className="text-3xl" /> My Pickups
      </h1>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 px-4 md:px-14 mb-12">
        {pickups.map((p) => (
          <div
            key={p._id}
            className="transform transition-transform duration-300 hover:scale-105 text-center"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-xl">
              <div className="relative group h-56 overflow-hidden mt-4">
            <img
  src={p.photo}
  alt={p.title}
  className="w-[90%] h-full object-cover rounded-2xl mx-auto"
/>

                <div className="absolute  bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6 flex flex-col justify-between h-full">
                <div>
                  <h2 className="text-2xl font-semibold text-yellow-800 mb-3">
                    {p.title}
                  </h2>
                  <div className="space-y-2 text-gray-700 text-sm">
                  <div className="flex justify-between  text-base">
                   <div>
                    <p className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-yellow-600" />
                      <span>
                        <b></b> {p.restaurantName} — {p.location}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FaUtensils className="text-yellow-600" />
                      <span>
                        <b>Food:</b> {p.foodType}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FaWeight className="text-yellow-600" />
                      <span>
                        <b>Quantity:</b> {p.quantity}
                      </span>
                    </p></div>
                  <div>
                    <p className="flex items-center gap-2">
                      <FaClock className="text-yellow-600" />
                      <span>
                        <b>Pickup Time:</b> {p.pickupTime}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <FaCheckCircle className="text-yellow-600" />
                      <span>
                        <b>Status:</b> {p.status === "Picked Up" ? "Picked Up" : "Assigned"}
                      </span>
                    </p></div>
                    </div>
                  </div>
                </div>

                {p.status === "Accepted" && (
                  <button
                    onClick={() => confirmPickup.mutate(p._id)}
                    className="mt-6 w-full bg-yellow-700 hover:bg-yellow-800 text-white py-2 rounded-lg font-medium  hover:animate-none"
                  >
                    Confirm Pickup
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default MyPickups;

