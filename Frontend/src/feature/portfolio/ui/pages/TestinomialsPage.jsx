import React, { useState, useEffect } from "react";
import Marque from "../components/Marque";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reviews from "../components/Reviews";
import ReviewForm from "../components/ReviewForm";

import { FiArrowUpRight, FiX, FiMessageSquare } from "react-icons/fi";

const TestinomialsPage = () => {
  const [activeBtn, setActiveBtn] = useState("Reviews");
  const [showReviewForm, setShowReviewForm] = useState(false);

  const toggleBtn = [
    { name: "Reviews", id: "Reviews" },
    { name: "Projects", id: "Projects" },
  ];

  const handleToggle = (id) => {
    setActiveBtn(id);
    setShowReviewForm(false);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
  };

  const openReviewForm = () => {
    setShowReviewForm(true);
  };

  const closeReviewForm = () => {
    setShowReviewForm(false);
  };

  // Close modal with Escape key
  useEffect(() => {
    if (!showReviewForm) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeReviewForm();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showReviewForm]);

  return (
    <section id="testimonials" className="relative w-full px-5 pt-5 pb-10">
      {/* Header */}
      <div className="relative flex w-full flex-col items-center justify-center gap-6 sm:flex-row sm:justify-center">
        {/* Toggle Buttons */}
        <div className="toggle relative flex w-fit items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5 shadow-[0_0_25px_rgba(252,108,38,0.05)] backdrop-blur-xl">
          {toggleBtn.map((btn) => (
            <button
              key={btn.id}
              onClick={() => handleToggle(btn.id)}
              className={`relative rounded-full border px-5 py-2 text-base font-medium tracking-wide transition-all duration-300 ease-out sm:px-8 sm:py-2.5 sm:text-lg ${
                activeBtn === btn.id
                  ? "border-[#fc6c26]/20 bg-[#fc6c26]/[0.12] text-[#fc6c26] shadow-[0_0_18px_rgba(252,108,38,0.1)]"
                  : "border-transparent text-white/50 hover:bg-white/[0.04] hover:text-white/90"
              }`}
            >
              {btn.name}
            </button>
          ))}
        </div>

        {/* Review CTA - Right Side */}
        {activeBtn === "Reviews" && (
          <button
            type="button"
            onClick={openReviewForm}
            className="group inline-flex items-center gap-3 rounded-full border border-[#FC6C26]/30 bg-[#FC6C26]/10 px-5 py-3 text-sm font-medium text-[#FC6C26] transition-all duration-300 hover:border-[#FC6C26] hover:bg-[#FC6C26] hover:text-white hover:shadow-[0_0_30px_rgba(252,108,38,0.2)] sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2"
          >
            <FiMessageSquare size={17} />

            <span>Write a Review</span>

            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        )}
      </div>

      {/* Reviews / Projects */}
      <div className="mt-12 w-full">
        {activeBtn === "Reviews" ? (
          <div className="w-full">
            <Reviews />
          </div>
        ) : (
          <div className="min-h-[400px] w-full rounded-2xl bg-red-100">
            {/* Projects content */}
          </div>
        )}
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md"
          onClick={closeReviewForm}
        >
          {/* Modal Card */}
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl animate-[modalIn_0.3s_ease-out] overflow-hidden rounded-2xl border border-white/10 bg-[#080808] shadow-[0_25px_100px_rgba(0,0,0,0.8)]"
          >
            {/* Modal Header */}
            <div className="relative flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FC6C26]/20 bg-[#FC6C26]/10 text-[#FC6C26]">
                  <FiMessageSquare size={19} />
                </div>

                <div>
                  <h2
                    id="review-modal-title"
                    className="text-base font-medium text-white sm:text-lg"
                  >
                    Write a Review
                  </h2>

                  <p className="text-xs text-[#666]">Share your experience</p>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeReviewForm}
                aria-label="Close review form"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#888] transition-all duration-300 hover:border-[#FC6C26]/30 hover:bg-[#FC6C26]/10 hover:text-[#FC6C26]"
              >
                <FiX size={19} />
              </button>
            </div>

            {/* Form Content */}
            <div className="max-h-[calc(100vh-120px)] overflow-y-auto">
              <ReviewForm />
            </div>
          </div>
        </div>
      )}

      {/* Bottom Marquee */}
      <div className="pointer-events-none relative mt-16 w-full">
        <Marque />
      </div>

      {/* Modal Animation */}
      <style>
        {`
          @keyframes modalIn {
            from {
              opacity: 0;
              transform: translateY(20px) scale(0.97);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
    </section>
  );
};

export default TestinomialsPage;
