import { Link } from "react-router";
export default function Banner() {
  // Array of slides
  const slides = [
    {
      id: "slide1",
      img: "https://i.ibb.co/xSXstG1D/banner.jpg",
      title: " Reduce Food Waste ",
      description:
        "Join our mission to reduce food waste and make sustainable food accessible for everyone.",
      btnText: "Details Now",
    },
    {
      id: "slide2",
      img: "https://i.ibb.co/93mp43Cg/hero.jpg",
      title: " Reduce Food Waste ",
      description:
        "Help communities minimize food waste and contribute to a healthier planet.",
      btnText: "Details Now",
    },
    {
      id: "slide3",
      img: "https://i.ibb.co/1f5XgYv/banner3.jpg",
      title: " Food Waste Reduction Platform",
      description:
        "Learn how to manage surplus food effectively and support local charities.",
      btnText: "Details Now",
    },
  ];

  return (
    <div className="relative w-full">
      <div className="carousel w-full relative">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={slide.id}
            className="carousel-item relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh]"
          >
            {/* Background image */}
            <img
              src={slide.img}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Overlay content */}
            <div className="absolute top-1/2 left-4 sm:left-6 md:left-16 transform -translate-y-1/2 rounded-md p-3 sm:p-4 md:p-8 lg:p-12 w-[90%] sm:w-10/12 md:w-8/12 lg:w-6/12 text-left">
              <h2 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-black">
                {slide.title}
              </h2>
              <p className="mt-2 mb-8 text-xs sm:text-sm md:text-base lg:text-lg text-black font-semibold">
                {slide.description}
              </p>
           

<Link
  to="/donations" // 👈 adjust to your All Donations route
  className="mt-20 px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 bg-black text-white font-semibold rounded-2xl shadow hover:bg-yellow-600 transition text-sm sm:text-base md:text-lg"
>
  {slide.btnText}
</Link>

            </div>

            {/* Navigation buttons */}
            <div className="absolute top-1/2 left-2 right-2 sm:left-5 sm:right-5 flex justify-between transform -translate-y-1/2">
              <button
                className="btn btn-circle"
                onClick={(e) => {
                  e.preventDefault();
                  const prevIndex = (index - 1 + slides.length) % slides.length;
                  document
                    .getElementById(slides[prevIndex].id)
                    .scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
              >
                ❮
              </button>
              <button
                className="btn btn-circle"
                onClick={(e) => {
                  e.preventDefault();
                  const nextIndex = (index + 1) % slides.length;
                  document
                    .getElementById(slides[nextIndex].id)
                    .scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
              >
                ❯
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
