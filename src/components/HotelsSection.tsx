"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import SectionBadge from "./SectionBadge";

interface HotelCardProps {
  index: number;
}

function HotelCard({ index }: HotelCardProps) {
  return (
    <div className="flex-shrink-0 w-[260px]">
      {/* Image area */}
      <div className="relative w-full h-[300px] rounded-card overflow-hidden bg-gray-200">
        {/* Placeholder — replace with real hotel image */}
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url('/images/hotel-${index + 1}.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "#D5D0C8",
          }}
        />
        {/* Circular avatar overlay at bottom-left (RTL: bottom-right visually) */}
        <div className="absolute bottom-3 right-3 w-16 h-16 rounded-full border-3 border-white overflow-hidden shadow-md bg-gray-300"
          style={{
            backgroundImage: `url('/images/hotel-avatar-${index + 1}.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "#B8B0A4",
          }}
        />
      </div>

      {/* Text below card */}
      <div className="mt-3 pr-1">
        <h3 className="text-gray-900 font-bold text-[0.95rem]">اسم الفندق</h3>
        <p className="text-gray-400 text-[0.75rem] mt-0.5">48 شارع القادسية، الدمام</p>
      </div>
    </div>
  );
}

export default function HotelsSection() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-main">
        {/* Header row — in RTL: first child = right (badge), second = left (arrows) */}
        <div className="flex items-center justify-between mb-8">
          <SectionBadge text="فنادقنا" />

          <div className="flex items-center gap-2">
            <button
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center
                text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all"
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

        {/* Scrollable cards row */}
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <HotelCard key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
