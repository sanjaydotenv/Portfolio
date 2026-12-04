import React from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Mukti Prasad Dash",
    role: "Fulls Stack Developer",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 4.3,
    message:
      "Mayur is an excellent developer. He builds clean interfaces and understands modern web development concepts very well.",
  },
  {
    id: 2,
    name: "Pradum",
    role: "MERN Stack Developer",
    image: "https://i.pravatar.cc/150?img=11",
    rating: 4.8,
    message:
      "Amazing work! The project was delivered with a clean UI, smooth functionality, and a well-structured backend.",
  },
  {
    id: 3,
    name: "Aditya Kumar",
    role: "Coding Mentor",
    image: "https://i.pravatar.cc/150?img=13",
    rating: 4.5,
    message:
      "Great developer with a strong understanding of React and backend technologies. Always focused on improving the quality of work.",
  },
  {
    id: 4,
    name: "Akash Warade",
    role: "MERN Stack Student",
    image: "https://i.pravatar.cc/150?img=14",
    rating: 4.9,
    message:
      "I really appreciate the dedication and effort put into building modern web applications. The experience was excellent.",
  },
  {
    id: 5,
    name: "Rahul Sharma",
    role: "Project Manager",
    image: "https://i.pravatar.cc/150?img=15",
    rating: 4.7,
    message:
      "Professional work, great communication, and attention to detail. The final result was exactly what we needed.",
  },
  {
    id: 6,
    name: "Aman Verma",
    role: "Business Owner",
    image: "https://i.pravatar.cc/150?img=16",
    rating: 5,
    message:
      "Excellent experience working together. The website looks modern, performs smoothly, and provides a great user experience.",
  },
];

const ReviewCard = ({ review }) => {
  // Round rating to nearest half-star
  const roundedRating = Math.round(review.rating * 2) / 2;

  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 === 0.5;

  return (
    <article className="review-card group relative flex h-full flex-col rounded-2xl border border-white/[0.09] bg-[#080808] p-5 transition-all duration-500 hover:border-orange-500/30 hover:bg-[#0d0c0b] sm:p-7 md:p-8">
      {/* Subtle blue card glow */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-blue-500/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Profile Section */}
      <div className="relative flex items-center gap-4 sm:gap-5">
        <div className="relative shrink-0">
          <img
            src={review.image}
            alt={review.name}
            loading="lazy"
            className="h-14 w-14 rounded-full border border-white/10 object-cover sm:h-[72px] sm:w-[72px]"
          />

          {/* Profile blue glow */}
          <div className="absolute -inset-1 -z-10 rounded-full bg-blue-500/20 blur-md" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-medium text-[#e5e5e5] sm:text-lg">
            {review.name}
          </h3>

          <p className="mt-1 truncate text-sm text-[#777777] sm:text-base">
            {review.role}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-5 h-px w-full bg-white/[0.09] sm:my-6" />

      {/* Rating Section */}
      <div className="mb-3 flex items-center gap-3">
        <span className="text-sm text-[#777777] sm:text-base">
          {review.rating.toFixed(1)}
        </span>

        <div className="flex items-center gap-1 text-base text-yellow-400 sm:text-lg">
          {Array.from({ length: fullStars }).map((_, index) => (
            <FaStar key={`full-${index}`} />
          ))}

          {hasHalfStar && <FaStarHalfAlt />}
        </div>
      </div>

      {/* Review Message */}
      <p className="relative text-[15px] leading-7 text-[#a5a5a5] sm:text-base sm:leading-7">
        {review.message}
      </p>
    </article>
  );
};

const Reviews = () => {
  return (
    <section className="relative w-full overflow-hidden py-12 sm:py-16 md:py-20">
      {/* Marquee Container */}
      <div className="review-marquee relative w-full">
        {/* Left Blue Fade */}
        <div className="review-fade-left pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 sm:w-24 md:w-40" />

        {/* Right Blue Fade */}
        <div className="review-fade-right pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 sm:w-24 md:w-40" />

        {/* Marquee Track */}
        <div className="review-marquee-track flex w-max">
          {/* First Group */}
          <div className="review-marquee-group flex shrink-0 items-stretch gap-4 pr-4 sm:gap-6 sm:pr-6">
            {reviews.map((review) => (
              <div
                key={`first-${review.id}`}
                className="w-[85vw] max-w-[420px] shrink-0 sm:w-[420px] md:w-[460px] lg:w-[500px] xl:w-[540px]"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          {/* Duplicate Group for Seamless Loop */}
          <div
            className="review-marquee-group flex shrink-0 items-stretch gap-4 pr-4 sm:gap-6 sm:pr-6"
            aria-hidden="true"
          >
            {reviews.map((review) => (
              <div
                key={`second-${review.id}`}
                className="w-[85vw] max-w-[420px] shrink-0 sm:w-[420px] md:w-[460px] lg:w-[500px] xl:w-[540px]"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
