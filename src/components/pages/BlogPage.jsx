// import React from "react";

// /* ---------- helpers (static UI only) ---------- */
// const SectionTitle = ({ children }) => (
//   <div className="mb-5">
//     <h3 className="text-lg font-extrabold tracking-tight">{children}</h3>
//     <div className="h-[3px] w-10 bg-red-600 mt-2" />
//   </div>
// );

// const Meta = ({ date = "10 May 2023", author = "Admin", comments = 0 }) => (
//   <ul className="flex flex-wrap items-center gap-5 text-xs text-gray-500">
//     <li className="flex items-center gap-1">
//       <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z" />
//       </svg>
//       {author}
//     </li>
//     <li className="flex items-center gap-1">
//       <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M7 2h10a2 2 0 0 1 2 2v3H5V4a2 2 0 0 1 2-2zm12 9H5v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9zM7 0C4.79 0 3 1.79 3 4v16c0 2.21 1.79 4 4 4h10c2.21 0 4-1.79 4-4V4c0-2.21-1.79-4-4-4H7z" />
//       </svg>
//       {date}
//     </li>
//     <li className="flex items-center gap-1">
//       <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" />
//       </svg>
//       {comments} Comments
//     </li>
//   </ul>
// );

// const LoadMore = () => (
//   <button className="mt-4 inline-block bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wide px-4 py-2 rounded">
//     LOAD MORE +
//   </button>
// );

// /* ---------- main component ---------- */
// export default function BlogStandard() {
//   return (
//     <section
//       className="py-12"
//       style={{ backgroundColor: "#f4f7fc" }}
//     >
//       <div className="max-w-[1180px] mx-auto px-4 md:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
//           {/* left column (posts) */}
//           <div className="lg:col-span-8 space-y-10">
//             {/* Post 1 */}
//             <article className="bg-white rounded-xl overflow-hidden shadow-md">
//               <img
//                 className="w-full h-auto"
//                 alt="Gourmet burgers"
//                 src="https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1600&auto=format&fit=crop"
//               />
//               <div className="p-6">
//                 <Meta />
//                 <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
//                   Bringing global flavors to your plate
//                 </h2>
//                 <p className="mt-3 text-[15px] leading-7 text-gray-600">
//                   Bringing global flavors to your plate means enjoying a diverse
//                   and exciting range of cuisines from around the world...
//                 </p>
//                 <LoadMore />
//               </div>
//             </article>

//             {/* Post 2 */}
//             <article className="bg-white rounded-xl overflow-hidden shadow-md">
//               <img
//                 className="w-full h-auto"
//                 alt="Hearty stew"
//                 src="https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=1600&auto=format&fit=crop"
//               />
//               <div className="p-6">
//                 <Meta />
//                 <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
//                   Where taste buds come to party
//                 </h2>
//                 <p className="mt-3 text-[15px] leading-7 text-gray-600">
//                   Enjoy a lively mix of flavors and textures inspired by kitchens
//                   across the world...
//                 </p>
//                 <LoadMore />
//               </div>
//             </article>

//             {/* Post 3 (text only) */}
//             <article className="bg-white rounded-xl shadow-md p-6">
//               <Meta />
//               <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
//                 World of flavors on your plate
//               </h2>
//               <p className="mt-3 text-[15px] leading-7 text-gray-600">
//                 A culinary passport—sweet, sour, salty, bitter, umami—brought together...
//               </p>
//               <LoadMore />
//             </article>

//             {/* Post 4 */}
//             <article className="bg-white rounded-xl overflow-hidden shadow-md">
//               <img
//                 className="w-full h-auto"
//                 alt="Burger & juice"
//                 src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1600&auto=format&fit=crop"
//               />
//               <div className="p-6">
//                 <Meta />
//                 <h2 className="mt-3 text-2xl font-extrabold text-gray-900">
//                   Our food will make your taste dance
//                 </h2>
//                 <p className="mt-3 text-[15px] leading-7 text-gray-600">
//                   Crafted plates with bold seasonings and careful balance—bright citrus,
//                   char-grilled edges, and buttery finishes...
//                 </p>
//                 <LoadMore />
//               </div>
//             </article>

//             {/* bottom gallery strip */}
//             <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
//               {[
//                 "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1543332164-6e82f355bad8?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1542528180-1c3c59a7a7d8?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1526312426976-593c2b999c1f?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=800&auto=format&fit=crop",
//                 "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop",
//               ].map((src, i) => (
//                 <img
//                   key={i}
//                   src={src}
//                   alt=""
//                   className="aspect-square w-full object-cover rounded-lg"
//                 />
//               ))}
//             </div>
//           </div>

//           {/* right column (sidebar) */}
//           <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
//             {/* Search */}
//             <div className="bg-white rounded-xl shadow-md p-5">
//               <SectionTitle>Search</SectionTitle>
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search..."
//                   className="w-full rounded-lg pl-10 pr-3 py-2 text-sm outline-none border border-gray-200 focus:ring-2 focus:ring-red-600"
//                 />
//                 <svg
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   fill="currentColor"
//                 >
//                   <path d="M21 20l-5.6-5.6a7 7 0 1 0-1.4 1.4L20 21l1-1zM5 10a5 5 0 1 1 10 0A5 5 0 0 1 5 10z"/>
//                 </svg>
//               </div>
//             </div>

//             {/* Category */}
//             <div className="bg-white rounded-xl shadow-md p-5">
//               <SectionTitle>Category</SectionTitle>
//               <ul className="divide-y divide-gray-200">
//                 {[["Chicken Burger", 50], ["American Pizza", 40], ["Italian Foods", 30], ["Sea Foods", 25], ["Royal Recipe", 50]].map(([label, count], i) => (
//                   <li key={i} className="flex items-center justify-between py-2 text-sm">
//                     <a className="hover:text-red-600" href="#">{label}</a>
//                     <span className="text-gray-500">({count})</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Recent Post */}
//             <div className="bg-white rounded-xl shadow-md p-5">
//               <SectionTitle>Recent Post</SectionTitle>
//               <div className="space-y-4">
//                 {[
//                   { img: "https://images.unsplash.com/photo-1604908176997-431664c8cfea?q=80&w=400&auto=format&fit=crop", title: "Bringing global flavors to your plate" },
//                   { img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop", title: "Where taste buds come to party" },
//                   { img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=400&auto=format&fit=crop", title: "World of flavors on your plate" },
//                   { img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop", title: "Our food will make your taste dance" },
//                 ].map((p, i) => (
//                   <a key={i} href="#" className="flex items-center gap-3 group">
//                     <img src={p.img} alt="" className="w-16 h-16 rounded-lg object-cover" />
//                     <div className="min-w-0">
//                       <p className="text-sm font-medium leading-tight group-hover:text-red-600 line-clamp-2">
//                         {p.title}
//                       </p>
//                       <span className="text-xs text-gray-500">10 May 2023</span>
//                     </div>
//                   </a>
//                 ))}
//               </div>
//             </div>
//             {/* Image Recent Post (3x3 grid) */}
// <div className="bg-white rounded-xl shadow-md p-5">
//   <SectionTitle>Recent Post</SectionTitle>
//   <div className="grid grid-cols-3 gap-2">
//     {[
//       "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1543332164-6e82f355bad8?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1542528180-1c3c59a7a7d8?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1526312426976-593c2b999c1f?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=400&auto=format&fit=crop",
//       "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=400&auto=format&fit=crop",
//     ].map((src, i) => (
//       <img
//         key={i}
//         src={src}
//         alt=""
//         className="w-full h-20 object-cover rounded-lg"
//       />
//     ))}
//   </div>
// </div>


//             {/* Popular Tags */}
//             <div className="bg-white rounded-xl shadow-md p-5">
//               <SectionTitle>Popular Tags</SectionTitle>
//               <div className="flex flex-wrap gap-2">
//                 {[["Chicken Burger", true], ["Chicken Fry"], ["Burger"], ["Italian"], ["Seafood"], ["Hot"], ["Organic"], ["Spice"]].map(([tag, primary], i) => (
//                   <span
//                     key={i}
//                     className={
//                       "px-3 py-1 text-xs rounded-full " +
//                       (primary ? "bg-red-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200")
//                     }
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </aside>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from "react";
import { FaStar, FaRegStar, FaHeart, FaFacebookF, FaTwitter, FaInstagram, FaPinterestP } from "react-icons/fa";

const ProductDetail = () => {
  const images = [
    "https://i.ibb.co/XYZ/burger1.jpg",
    "https://i.ibb.co/XYZ/burger2.jpg",
    "https://i.ibb.co/XYZ/burger3.jpg"
  ];

  const [mainImage, setMainImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const stars = [];
    for (let i = 0; i < fullStars; i++) stars.push(<FaStar key={i} className="text-red-500" />);
    if (halfStar) stars.push(<FaRegStar key="half" className="text-red-500" />);
    return <div className="flex gap-1">{stars}</div>;
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Images */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-4">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx}`}
                className="w-20 h-20 object-cover cursor-pointer border border-gray-200"
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
          <div className="flex-1 flex justify-center items-center">
            <img src={mainImage} alt="Main Product" className="w-[400px] h-[400px] object-cover rounded-md" />
          </div>
        </div>

        {/* Right Info */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">Italian Beef Burger</h1>
          <div className="flex items-center gap-4">
            <span className="text-red-600 text-xl font-semibold">$56.23</span>
            <span className="line-through text-gray-400">$56.23</span>
          </div>
          <div className="flex items-center gap-2">
            {renderStars(4.9)}
            <span className="text-gray-500 text-sm">(Customers Reviews)</span>
          </div>
          <p className="text-gray-700">
            Aliquam finibus purus vitae sapien pulvinar tincidunt. In porta eleifend fringilla. Vestibulum bibendum rhoncus magna, ut dapibus mauris suscipit eu. Nullam laoreet nec eros
          </p>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center border border-gray-300 rounded">
              <button
                className="px-3 py-1 text-gray-700 font-bold"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >-</button>
              <span className="px-4">{quantity}</span>
              <button
                className="px-3 py-1 text-gray-700 font-bold"
                onClick={() => setQuantity(quantity + 1)}
              >+</button>
            </div>
            <button className="bg-red-600 text-white px-6 py-2 font-semibold rounded hover:bg-red-700 transition">ADD TO CART</button>
            <button className="border border-gray-300 p-2 rounded hover:bg-gray-100"><FaHeart className="text-gray-700" /></button>
          </div>

          <div className="flex flex-col gap-1 mt-4 text-sm">
            <p><span className="font-semibold">CATEGORY :</span> Restaurant Burger</p>
            <p><span className="font-semibold">TAGS :</span> Beef Burger</p>
          </div>

          {/* Share */}
          <div className="flex items-center gap-2 mt-4">
            <span className="font-semibold">Share</span>
            <div className="flex gap-2 text-gray-500">
              <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
              <FaTwitter className="hover:text-blue-400 cursor-pointer" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer" />
              <FaPinterestP className="hover:text-red-500 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12 border-t border-gray-200 pt-4">
        <div className="flex gap-6 border-b border-gray-200 mb-4">
          <button
            onClick={() => setActiveTab("description")}
            className={`pb-2 font-semibold ${activeTab === "description" ? "border-b-2 border-red-600 text-black" : "text-gray-500"}`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-2 font-semibold ${activeTab === "reviews" ? "border-b-2 border-red-600 text-black" : "text-gray-500"}`}
          >
            Reviews (3)
          </button>
        </div>
        <div className="text-gray-700">
          {activeTab === "description" && (
            <p>
              Aliquam finibus purus vitae sapien pulvinar tincidunt. In porta eleifend fringilla. Vestibulum bibendum rhoncus magna, ut dapibus mauris suscipit eu. Nullam laoreet nec eros.
              <br /><br />
              Donec ultricies diam nulla, vel dictum justo dapibus aliquet. Morbi a mollis ipsum. Quisque nec posuere lectus. Etiam faucibus, dui nec facilisis posuere, velit est congue ex...
            </p>
          )}
          {activeTab === "reviews" && (
            <p>
              Review section content goes here...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

