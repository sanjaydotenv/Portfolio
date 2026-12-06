import React from "react";
import { FaStar, FaStarHalfAlt, FaQuoteRight } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "Rohit Verma",
    role: "Small Business Owner",
    initials: "RV",
    rating: 4.8,
    message:
      "I wanted a professional website for my business, and Sanjay understood the overall idea quite well. The design feels clean, and the website is easy to navigate.",
  },
  {
    id: 2,
    name: "Ankit Patel",
    role: "Startup Founder",
    initials: "AP",
    rating: 4.7,
    message:
      "The website turned out better than I expected. I liked the modern design and how everything was organized. It gives the business a much more professional online presence.",
  },
  {
    id: 3,
    name: "Harsh Gupta",
    role: "Digital Marketing Executive",
    initials: "HG",
    rating: 4.6,
    message:
      "The website looks modern and works smoothly across different screen sizes. The overall layout is clean, and the important information is easy to find.",
  },
  {
    id: 4,
    name: "Nikhil Sharma",
    role: "Freelance Consultant",
    initials: "NS",
    rating: 4.9,
    message:
      "Sanjay understood the requirements and paid attention to the details. The final website feels polished and has a much better user experience than the previous one.",
  },
  {
    id: 5,
    name: "Vivek Yadav",
    role: "E-commerce Business Owner",
    initials: "VY",
    rating: 4.8,
    message:
      "I liked the overall presentation of the website. The product sections are well arranged, and the design feels professional without being unnecessarily complicated.",
  },
  {
    id: 6,
    name: "Aarav Singh",
    role: "Marketing Manager",
    initials: "AS",
    rating: 4.7,
    message:
      "The website has a clean visual style and a smooth browsing experience. Sanjay put good effort into making the design consistent and easy to use.",
  },
];
const ReviewCard = ({ review }) => {
  const roundedRating = Math.round(review.rating * 2) / 2;
  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 === 0.5;

  return (
    <article className="review-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080808] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#fc6c26]/30 hover:bg-[#0b0b0b] sm:p-7 md:p-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#fc6c26]/[0.04] blur-3xl transition-all duration-500 group-hover:bg-[#fc6c26]/[0.09]" />

      {/* Top Section */}
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          {/* Initials Avatar */}
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#fc6c26]/20 bg-[#fc6c26]/[0.08] sm:h-16 sm:w-16">
            <span className="text-lg font-medium tracking-wide text-[#fc6c26] sm:text-xl">
              {review.initials}
            </span>

            <div className="absolute -inset-1 -z-10 rounded-full bg-[#fc6c26]/10 blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>

          {/* Reviewer Details */}
          <div className="min-w-0">
            <h3 className="truncate text-base font-medium text-[#e5e5e5] sm:text-lg">
              {review.name}
            </h3>

            <p className="mt-1 truncate text-sm text-[#777777]">
              {review.role}
            </p>
          </div>
        </div>

        {/* Quote Icon */}
        <div className="shrink-0 pt-1 text-2xl text-white/[0.08] transition-colors duration-300 group-hover:text-[#fc6c26]/30 sm:text-3xl">
          <FaQuoteRight />
        </div>
      </div>

      {/* Divider */}
      <div className="my-6 h-px w-full bg-white/[0.07]" />

      {/* Rating */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-sm text-yellow-400 sm:text-base">
            {Array.from({ length: fullStars }).map((_, index) => (
              <FaStar key={`full-${index}`} />
            ))}

            {hasHalfStar && <FaStarHalfAlt />}
          </div>

          <span className="text-sm font-medium text-[#e5e5e5]">
            {review.rating.toFixed(1)}
          </span>
        </div>

        <span className="rounded-full border border-white/[0.07] px-3 py-1 text-xs text-[#777777]">
          Sample
        </span>
      </div>

      {/* Review Message */}
      <p className="relative text-[15px] leading-7 text-[#a5a5a5] sm:text-base sm:leading-7">
        {review.message}
      </p>

      {/* Bottom Accent */}
      <div className="mt-auto pt-6">
        <div className="h-[2px] w-10 rounded-full bg-[#fc6c26]/40 transition-all duration-500 group-hover:w-16 group-hover:bg-[#fc6c26]" />
      </div>
    </article>
  );
};

const Reviews = () => {
  return (
    <section className="relative w-full overflow-hidden py-12 sm:py-16 md:py-20">
      {/* Marquee Container */}
      <div className="review-marquee relative w-full">
        {/* Left Fade */}
        <div className="review-fade-left pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 sm:w-24 md:w-40" />

        {/* Right Fade */}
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

          {/* Duplicate Group */}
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
