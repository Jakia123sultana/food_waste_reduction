// export default function Banner() {
//   return (
//     <>
//      <div className="carousel w-full">
//   <div id="slide1" className="carousel-item relative w-full">
//     <img
//       src="https://i.ibb.co/xSXstG1D/banner.jpg"
//       className="w-full h-[80vh] object-cover"  />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide4" className="btn btn-circle">❮</a>
//       <a href="#slide2" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide2" className="carousel-item relative w-full">
//     <img
//       src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide1" className="btn btn-circle">❮</a>
//       <a href="#slide3" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide3" className="carousel-item relative w-full">
//     <img
//       src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide2" className="btn btn-circle">❮</a>
//       <a href="#slide4" className="btn btn-circle">❯</a>
//     </div>
//   </div>
//   <div id="slide4" className="carousel-item relative w-full">
//     <img
//       src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
//       className="w-full" />
//     <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
//       <a href="#slide3" className="btn btn-circle">❮</a>
//       <a href="#slide1" className="btn btn-circle">❯</a>
//     </div>
//   </div>
// </div> 



//   {/* <div className="mt-4 mb-4">
//       <div className="max-w-sm rounded-2xl overflow-hidden shadow-xl bg-[#1a1a1a] hover:shadow-orange-600/40 transition-all duration-300 group">
//       <img
//         src="https://i.ibb.co/tMDRqZkF/masala.jpg"
//         alt="Food Dish"
//         className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
//       />
//       <div className="p-5">
//         <h2 className="text-xl font-bold text-yellow-600 group-hover:text-orange-500 transition-colors">
//           Special Veg Thali
//         </h2>
//         <p className="mt-2 text-sm text-gray-300 leading-relaxed">
//           A wholesome Indian platter with dal, paneer, rice, and mixed vegetables, crafted for nourishment.
//         </p>
//         <div className="mt-4 flex justify-center">
  
//           <button className="px-28  py-2 bg-gradient-to-r bg-yellow-700 text-white rounded-xl font-medium shadow-md">
//             Donate Now
//           </button>
//         </div>
//       </div>
//     </div>
//   </div> */}




//     </>
//   );
// }


export default function Banner() {
  return (
    <div className="carousel w-full">
      {/* Slide 1 */}
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co/xSXstG1D/banner.jpg"
          className="w-full h-[80vh] object-cover"
          alt="Banner Slide 1"
        />
        <div className="absolute top-40 left-16 bg-opacity-50 rounded-md px-4 py-2 w-1/2">
          <h2 className="lg:text-3xl md:text-2xl text-2xl font-bold text-black">
            Local Food Waste Reduction Platform
          </h2>
          <button className="font-bold bg-yellow-700 text-white btn rounded-2xl mt-4 py-6 px-12 border-none">
            Details Now
          </button>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 2 */}
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co/93mp43Cg/hero.jpg"
          className="w-full h-[80vh] object-cover"
          alt="Banner Slide 2"
        />
        <div className="absolute top-40 left-16 bg-opacity-50 rounded-md px-4 py-2 w-1/2">
          <h2 className="lg:text-3xl md:text-2xl text-2xl font-bold text-black">
            Local Food Waste Reduction Platform
          </h2>
          <button className="font-bold bg-yellow-700 text-white btn rounded-2xl mt-4 py-6 px-12 border-none">
            Details Now
          </button>
        </div>
        <div className="absolute left-5 right-5 top-1/2 flex justify-between transform -translate-y-1/2">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>
  );
}



