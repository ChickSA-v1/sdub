"use client";

import { useState } from "react";
import SectionBadge from "./SectionBadge";

const rightFAQs = [
  {
    q: "كيف يمكنني حجز مكان ضيافة؟",
    a: "يمكنك استعراض أماكن الضيافة المتاحة على الموقع واختيار المكان المناسب لك، ثم تحديد تاريخ الإقامة وإتمام عملية الحجز بسهولة عبر الموقع.",
  },
  { q: "هل يمكن تعديل أو إلغاء الحجز؟", a: "" },
  { q: "ما هي طرق الدفع المتاحة؟", a: "" },
  { q: "هل الصور المعروضة للمكان حقيقية؟", a: "" },
  { q: "هل تتوفر خدمة دعم للعملاء؟", a: "" },
];

const leftFAQs = [
  { q: "هل يمكن الحجز لفترات قصيرة أو طويلة؟", a: "" },
  { q: "هل تشمل أماكن الضيافة خدمات إضافية؟", a: "" },
  { q: "ما هي طرق الدفع المتاحة؟", a: "" },
  { q: "هل الصور المعروضة للمكان حقيقية؟", a: "" },
  { q: "هل تتوفر خدمة دعم للعملاء؟", a: "" },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className={`w-full flex items-center gap-3 px-5 py-4 rounded-full text-right transition-all ${
          isOpen
            ? "bg-cream-dark"
            : "bg-cream-dark/60 hover:bg-cream-dark"
        }`}
      >
        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-light transition-all ${
            isOpen
              ? "bg-primary text-white"
              : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
        <span className="text-gray-800 text-[0.85rem] font-semibold flex-1">
          {question}
        </span>
      </button>
      {isOpen && answer && (
        <div className="px-5 pt-3 pb-1">
          <p className="text-gray-500 text-[0.8rem] leading-[1.9]">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<string>("right-0");

  const handleToggle = (key: string) => {
    setOpenIndex(openIndex === key ? "" : key);
  };

  return (
    <section className="py-14 lg:py-20 bg-cream">
      <div className="container-main">
        {/* Header — centered */}
        <div className="text-center mb-10">
          <SectionBadge text="اسئلة شائعه" />
          <h2 className="text-[1.5rem] lg:text-[2rem] font-bold text-gray-900 leading-[1.6]">
            كل ما تحتاج لمعرفته
            <br />
            عن سدوبوتيك
          </h2>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Right column */}
          <div className="flex flex-col gap-3">
            {rightFAQs.map((faq, i) => (
              <FAQItem
                key={`right-${i}`}
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === `right-${i}`}
                onToggle={() => handleToggle(`right-${i}`)}
              />
            ))}
          </div>

          {/* Left column */}
          <div className="flex flex-col gap-3">
            {leftFAQs.map((faq, i) => (
              <FAQItem
                key={`left-${i}`}
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === `left-${i}`}
                onToggle={() => handleToggle(`left-${i}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
