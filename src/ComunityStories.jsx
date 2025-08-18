import React, { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import useAxiosSecure from './hooks/useAxiosSecure';
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6';

export default function CommunityStories() {
  const axios = useAxiosSecure();
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { data: reviews = [], isLoading, error } = useQuery({
    queryKey: ['community-stories'],
    queryFn: async () => {
      const res = await axios.get('/allreviews');
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center py-10">Loading stories...</p>;
  if (error) return <p className="text-center py-10 text-red-600">Failed to load stories.</p>;
  if (!reviews.length) return <p className="text-center py-10">No stories available.</p>;

  const gap = 18;

  const scrollLeft = () => {
    const newIndex = Math.max(activeIndex - 1, 0);
    setActiveIndex(newIndex);
    const cardWidth = scrollRef.current.children[0].offsetWidth;
    scrollRef.current?.scrollTo({ left: newIndex * (cardWidth + gap), behavior: 'smooth' });
  };

  const scrollRight = () => {
    const newIndex = Math.min(activeIndex + 1, reviews.length - 1);
    setActiveIndex(newIndex);
    const cardWidth = scrollRef.current.children[0].offsetWidth;
    scrollRef.current?.scrollTo({ left: newIndex * (cardWidth + gap), behavior: 'smooth' });
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    return (
      <div className="flex text-yellow-400 text-lg">
        {[...Array(fullStars)].map((_, i) => <span key={i}>★</span>)}
        {halfStar && <span>☆</span>}
      </div>
    );
  };

  return (
    <div className="bg-gray-100 py-12 px-6 md:px-16 lg:px-24">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-black">
            Community <span className="text-yellow-700">Stories</span>
          </h2>
          <p className="text-black mt-2">
            Real experiences shared by our community members.
          </p>
        </div>

        {/* Arrows */}
        <div className="flex gap-2 mt-4 md:mt-0">
          <motion.button
            aria-label="scroll-left"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollLeft}
            className="flex items-center justify-center rounded-full p-2 bg-white shadow"
          >
            <FaArrowLeftLong size={20} className="text-yellow-700" />
          </motion.button>
          <motion.button
            aria-label="scroll-right"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollRight}
            className="flex items-center justify-center rounded-full p-2 bg-white shadow"
          >
            <FaArrowRightLong size={20} className="text-yellow-700" />
          </motion.button>
        </div>
      </div>

      {/* Scrollable cards */}
      <div className="overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-4"
        >
          {reviews.map((r, i) => {
            let scaleClass = "scale-90";
            if (i === activeIndex) scaleClass = "scale-105";
            else if (i === activeIndex + 1) scaleClass = "scale-95";

            return (
              <div
                key={r._id}
                className={`flex-shrink-0 w-[260px] sm:w-[280px] md:w-[260px] transition-all duration-[1200ms] ease-in-out transform ${scaleClass} bg-white p-6 rounded-xl shadow-lg flex flex-col items-start gap-4`}
              >
                <img
                  src={r.userPhoto}
                  alt={r.name}
                  className="w-14 h-14 rounded-full mb-2"
                />
                {renderStars(r.rating)}
                <p className="text-black mt-2 mb-4 italic">“{r.description}”</p>
                <div>
                  <h4 className="font-semibold text-black">{r.name}</h4>
                  <p className="text-gray-500 text-sm">{r.restaurantName} - Restaurant</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
