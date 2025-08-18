import React from "react";

// Drop this component anywhere in your app. It uses only Tailwind classes.
// The layout and spacing are tuned to match the provided screenshot as-is.
export default function TestimonialsAndExpertsFoodWaste() {

  return (
    <section className="bg-gray-50 py-14 md:py-20">
      <div className="max-w-[1150px] mx-auto px-5 md:px-8">
        {/* ===== Top: Testimonials & Reviews ===== */}
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
          {/* Left column: heading + card + dots */}
          <div className="col-span-12 md:col-span-7">

            <h2 className="mt-1 text-[28px] leading-[1.18] md:text-[36px] font-extrabold text-black">
              Our Volunteers <br className="hidden md:block" /> Feedbacks
            </h2>

            {/* Feedback card */}
            <div className="relative mt-6 max-w-[460px] rounded-2xl border border-gray-200 shadow-sm bg-white p-6 md:p-7">
              <p className="text-[14px] md:text-[15px] leading-[1.75] text-gray-600">
                Thanks to this platform, we rescued hundreds of meals and helped families in need. Food waste is now a thing of the past!
              </p>
              <div className="mt-4 md:mt-5 font-semibold text-black text-[13px] md:text-[14px]">Alex Morgan</div>

              {/* yellow circle in bottom-right of the card */}
              <span className="absolute right-4 bottom-4 inline-block w-[34px] h-[34px] rounded-full bg-[#FFD33D] border-2 border-white" />
            </div>

            {/* slider dots */}
            <div className="mt-4 flex items-center gap-2 pl-1">
              <span className="w-[7px] h-[7px] rounded-full bg-rose-600" />
              <span className="w-[7px] h-[7px] rounded-full bg-gray-300" />
              <span className="w-[7px] h-[7px] rounded-full bg-gray-300" />
            </div>
          </div>

          {/* Right column: 3 images arranged exactly as in screenshot */}
          <div className="col-span-12 md:col-span-5 relative min-h-[320px] md:min-h-[360px]">
            {/* top-right food donation */}
            <div className="absolute -top-2 right-8 md:right-10 w-[160px] md:w-[190px] h-[120px] md:h-[140px] rounded-xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop"
                alt="Food Donation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* middle-left red rounded rectangle with surplus food */}
            <div className="absolute top-[96px] md:top-[110px] left-3 w-[160px] md:w-[190px] h-[120px] md:h-[140px] rounded-2xl overflow-hidden shadow-md">
              <div className="w-full h-full relative">
                <img
                  src="https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1169&auto=format&fit=crop"
                  alt="Surplus Food"
                  className="w-full h-full object-cover mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-rose-600/80" />
              </div>
            </div>

            {/* bottom-right rescued meals */}
            <div className="absolute bottom-0 right-0 w-[170px] md:w-[200px] h-[130px] md:h-[150px] rounded-xl overflow-hidden shadow-md">
              <img
                src="https://i.ibb.co.com/KpQpTP8F/poor3.jpg"
                alt="Rescued Meals"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ===== Divider space to match screenshot ===== */}
       

        {/* ===== Meet Our Experts ===== */}

      </div>
    </section>
  );
}

function ExpertCardFoodWaste({ img, name, role }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* chef cutout sitting above the circle */}
      <div className="z-10 -mb-12 md:-mb-14">
        <img
          src={img}
          alt={name}
          className="w-[200px] md:w-[220px] h-[200px] md:h-[220px] object-cover rounded-[26px] shadow-md"
        />
      </div>

      {/* circular card */}
      <div className="relative w-[260px] h-[260px] md:w-[280px] md:h-[280px] rounded-full bg-white border border-gray-200 shadow-sm flex flex-col items-center justify-end pb-8">
        <div className="absolute top-10 text-[12px] font-semibold text-rose-600">{role}</div>
        <div className="mt-24 md:mt-28 text-[16px] md:text-[17px] font-bold text-black">{name}</div>

        {/* grey rating dots */}
        <div className="mt-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gray-300" />
          <span className="w-3 h-3 rounded-full bg-gray-300" />
          <span className="w-3 h-3 rounded-full bg-gray-300" />
        </div>

        {/* signature scribble */}
        <svg viewBox="0 0 120 22" className="mt-3 w-[90px] h-[16px] text-gray-400">
          <path
            d="M2 15c10-8 18 8 28 0s16-8 22-2 14 2 18-2 10-6 18-2 10 4 14-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* small green herb dots for subtle garnish like screenshot */}
      <div className="pointer-events-none absolute -top-2 left-8 flex gap-2">
        <span className="w-2 h-2 bg-emerald-500 rounded-full" />
        <span className="w-[6px] h-[6px] bg-emerald-400 rounded-full" />
        <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full" />
      </div>
    </div>
  );
}
