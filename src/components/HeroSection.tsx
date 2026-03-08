"use client";

import { ExternalLinkIcon, ArrowLeftIcon, ArrowRightIcon } from "./icons";
import ImageCard from "./ImageCard";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-main py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-6">
          {/* Right side — Text content (in RTL, first child = right) */}
          <div className="w-full lg:w-[38%] pt-4 lg:pt-12 relative z-10">
            <h1 className="text-[2rem] lg:text-[2.65rem] xl:text-[2.85rem] font-extrabold text-gray-900 mb-5 leading-[1.35]">
              نصنع تجارب ضيافة
              <br />
              تعكس أصالة المملكة
            </h1>

            <p className="text-gray-500 text-[0.88rem] leading-[1.85] mb-8">
              نساعد أصحاب المشاريع الفندقية في المملكة العربية السعودية
              <br />
              على تطوير وتشغيل منشآتهم وفق أحدث معايير الضيافة العالمية.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <a href="#book" className="btn-primary flex items-center gap-2 text-[13px] px-6 py-3">
                <ExternalLinkIcon className="w-3.5 h-3.5" />
                <span>احجز الان</span>
              </a>
              <a href="#projects" className="btn-outline flex items-center gap-2 text-[13px] px-5 py-3">
                <ExternalLinkIcon className="w-3.5 h-3.5" />
                <span>استكشف مشاريعنا</span>
              </a>
            </div>
          </div>

          {/* Left side — Card carousel (in RTL, second child = left) */}
          <div className="w-full lg:w-[62%] relative">
            {/* In RTL flex-row: first child = right, second child = left */}
            <div className="flex items-center justify-center lg:justify-start gap-0">
              {/* Small cards — right in RTL (closer to text column), overlapping main card */}
              <div className="hidden md:flex flex-col gap-3 relative z-10 -ml-10">
                <ImageCard index={1} variant="small" />
                <ImageCard index={2} variant="small" />
              </div>

              {/* Main large card — left in RTL (towards page left edge) */}
              <div className="relative z-20">
                <ImageCard index={0} variant="large" />

                {/* Left arrow (visual left of card) */}
                <button
                  className="absolute -left-5 top-1/2 -translate-y-1/2 z-30
                    w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center
                    text-primary hover:bg-primary hover:text-white transition-all"
                  aria-label="السابق"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </button>

                {/* Right arrow (visual right of card, between cards) */}
                <button
                  className="absolute -right-5 top-1/2 -translate-y-1/2 z-30
                    w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center
                    text-primary hover:bg-primary hover:text-white transition-all"
                  aria-label="التالي"
                >
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
