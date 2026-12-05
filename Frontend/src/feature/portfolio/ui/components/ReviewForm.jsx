import React, { useState } from "react";

import { FaStar } from "react-icons/fa";

import { FiUser, FiBriefcase, FiMessageSquare, FiSend } from "react-icons/fi";

const ReviewForm = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const reviewData = {
      ...formData,
      rating,
    };

    console.log(reviewData);

    // Connect your backend API here
  };

  const inputClass =
    "w-full rounded-xl border border-white/[0.08] bg-[#0b0b0b] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#555] focus:border-[#FC6C26]/60 focus:bg-[#101010] focus:ring-2 focus:ring-[#FC6C26]/10";

  return (
    <section className="relative w-full overflow-hidden px-4 py-6 sm:px-6 sm:py-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.08] blur-[100px]" />

      <div className="relative mx-auto max-w-2xl">
        {/* Section Heading */}
        <div className="mb-6 text-center">
          <p className="mb-2 font-mono text-xs text-[#FC6C26] sm:text-sm">
            // Your Feedback
          </p>

          <h2 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
            Share Your <span className="text-[#FC6C26]">Experience</span>
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#777]">
            Worked with me? I'd love to hear about your experience.
          </p>
        </div>

        {/* Form Card */}
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#080808]/95 p-5 shadow-[0_0_60px_rgba(37,99,235,0.06)] backdrop-blur-xl sm:p-6">
          {/* Top Accent */}
          <div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FC6C26]/60 to-transparent" />

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name + Role */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[#d4d4d4]">
                  Your Name
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666]" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    maxLength={60}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* Role */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-[#d4d4d4]">
                  Your Role <span className="text-[#555]">(Optional)</span>
                </label>

                <div className="relative">
                  <FiBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666]" />

                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="Business Owner"
                    maxLength={80}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-medium text-[#d4d4d4]">
                How was your experience?
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, index) => {
                    const starValue = index + 1;

                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        className="rounded-md p-1 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#FC6C26]/40"
                      >
                        <FaStar
                          className={`text-2xl transition-colors duration-200 sm:text-3xl ${
                            starValue <= (hoverRating || rating)
                              ? "text-[#FC6C26]"
                              : "text-[#333]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <span className="text-sm text-[#777]">
                  {rating === 0 ? "Select a rating" : `${rating} out of 5`}
                </span>
              </div>

              <input
                type="number"
                name="rating"
                value={rating}
                required
                min="1"
                max="5"
                readOnly
                className="sr-only"
                aria-label="Rating"
              />
            </div>

            {/* Review Message */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-[#d4d4d4]">
                Your Review
              </label>

              <div className="relative">
                <FiMessageSquare className="absolute left-4 top-4 text-[#666]" />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your experience working together..."
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={4}
                  className={`${inputClass} resize-none pl-11`}
                />
              </div>

              <div className="text-right text-xs text-[#555]">
                {formData.message.length}/1000
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={rating === 0}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#FC6C26] px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#ff8547] hover:shadow-[0_0_30px_rgba(252,108,38,0.2)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Submit Review
              <FiSend className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            {/* Privacy Note */}
            <p className="text-center text-xs leading-5 text-[#555]">
              Your feedback will be reviewed before appearing on the website.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReviewForm;
