"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import SectionBadge from "./SectionBadge";

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill={filled ? "#F5A623" : "#D1D5DB"}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg
      className="w-14 h-14 text-primary"
      viewBox="0 0 64 64"
      fill="currentColor"
    >
      <path d="M14 30c-4.4 0-8-3.6-8-8s3.6-8 8-8c6.6 0 12 5.4 12 12 0 8.8-7.2 16-16 16v-4c6.6 0 12-5.4 12-12 0-.7-.1-1.3-.2-2H14zm28 0c-4.4 0-8-3.6-8-8s3.6-8 8-8c6.6 0 12 5.4 12 12 0 8.8-7.2 16-16 16v-4c6.6 0 12-5.4 12-12 0-.7-.1-1.3-.2-2H42z" />
    </svg>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-main">
        {/* Header — centered */}
        <div className="text-center mb-10">
          <SectionBadge text="اسئلة شائعه" />
          <h2 className="text-[1.5rem] lg:text-[2rem] font-bold text-gray-900 leading-[1.5]">
            ما يقوله ضيوفنا
          </h2>
        </div>

        {/* Content — two sides */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Right side — Text content */}
          <div className="flex-1 text-center lg:text-right order-2 lg:order-1">
            <h3 className="text-[1.2rem] font-bold text-gray-900 mb-3">
              تجربة إقامة رائعة
            </h3>

            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-4 justify-center lg:justify-start">
              <StarIcon filled />
              <StarIcon filled />
              <StarIcon filled />
              <StarIcon filled />
              <StarIcon filled={false} />
            </div>

            {/* Quote text */}
            <p className="text-gray-500 text-[0.85rem] leading-[1.9] mb-5 max-w-md mx-auto lg:mx-0">
              كانت تجربة الإقامة ممتازة. المكان نظيف ومريح والموقع قريب من جميع
              الخدمات. بالتأكيد سأقوم بالحجز مرة أخرى.
            </p>

            {/* Author name */}
            <p className="text-gray-900 font-bold text-[1rem] mb-5">
              أحمد العتيبي
            </p>

            {/* Navigation arrows */}
            <div className="flex items-center gap-2 justify-center lg:justify-start">
              <button
                className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center
                  hover:bg-primary-dark transition-all"
                aria-label="التالي"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <button
                className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center
                  text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all"
                aria-label="السابق"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Left side — Photo with quote icon */}
          <div className="flex-1 flex justify-center lg:justify-start order-1 lg:order-2 relative">
            <div className="relative">
              {/* Quote icon — top right */}
              <div className="absolute -top-4 -right-4 z-10">
                <QuoteIcon />
              </div>

              {/* Person image */}
              <div
                className="w-[280px] lg:w-[320px] h-[340px] lg:h-[400px] rounded-2xl overflow-hidden"
                style={{
                  backgroundImage: "url('/images/testimonial-1.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#C4A882",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
