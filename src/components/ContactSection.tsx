import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import SectionBadge from "./SectionBadge";

const contactCards = [
  {
    title: "معلومات التواصل",
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    lines: ["+966 50 000 0000", "(316) 555-0116"],
    dir: "ltr" as const,
  },
  {
    title: "البريد الإلكتروني",
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    lines: ["info@sduksa.com", "Contact@sduksa.com"],
    dir: "ltr" as const,
  },
  {
    title: "ساعات العمل",
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    lines: ["يومياً من 9 صباحاً حتى 10 مساءً"],
    dir: "rtl" as const,
  },
  {
    title: "العنوان",
    icon: (
      <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    lines: ["18 شارع لقمان، خميس مشيط", "2 شارع ابن ربيع سليمان، الهفوف"],
    dir: "rtl" as const,
  },
];

export default function ContactSection() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-main">
        {/* Header row */}
        <div className="flex items-center justify-between mb-6">
          <SectionBadge text="تواصل معنا" />

          <div className="flex items-center gap-2">
            <button
              className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center
                text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all"
              aria-label="التالي"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
            <button
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center
                hover:bg-primary-dark transition-all"
              aria-label="السابق"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-[0.85rem] leading-[1.85] mb-10 text-center">
          نحن هنا لمساعدتك والإجابة على جميع استفساراتك المتعلقة بالحجز وأماكن الضيافة.
          <br />
          يمكنك التواصل معنا عبر القنوات التالية وسيسعد فريقنا بخدمتك.
        </p>

        {/* Contact cards — 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactCards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center"
            >
              <div className="w-14 h-14 rounded-full bg-cream-dark flex items-center justify-center mx-auto mb-4">
                {card.icon}
              </div>
              <h3 className="text-gray-900 font-bold text-[0.9rem] mb-3">
                {card.title}
              </h3>
              {card.lines.map((line, j) => (
                <p
                  key={j}
                  className="text-gray-400 text-[0.78rem] leading-relaxed"
                  dir={card.dir}
                >
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
