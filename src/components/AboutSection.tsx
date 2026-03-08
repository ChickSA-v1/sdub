import SectionBadge from "./SectionBadge";
import { ExternalLinkIcon } from "./icons";

export default function AboutSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container-main">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Right column — Heading, description, stats */}
          <div className="flex-1">
            <SectionBadge text="من نحن" />
            <h2 className="text-[1.5rem] lg:text-[1.85rem] font-bold text-gray-900 mb-5 leading-[1.5]">
              تجربة ضيافة تجمع بين الراحة والتميز
            </h2>

            <p className="text-gray-500 text-[0.85rem] leading-[1.9] mb-5">
              نحن منصة متخصصة في توفير أماكن ضيافة مميزة في مختلف
              {" "}المدن،
              <br />
              حيث نساعد المسافرين والزوار على العثور على أفضل خيارات
              <br />
              الإقامة بسهولة وراحة.
            </p>

            {/* Stats */}
            <p className="text-gray-900 font-bold text-[0.95rem] mb-3">
              أكثر من 100 ألف حجز ناجح
            </p>

            {/* Avatar group placeholder */}
            <div className="flex items-center">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white overflow-hidden"
                    style={{
                      backgroundImage: `url('/images/avatar-${i + 1}.jpg')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundColor: ["#C4A882", "#8B6F5E", "#A0C4B8", "#D4A574"][i],
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Left column — More text + CTA */}
          <div className="flex-1 flex flex-col justify-start pt-0 lg:pt-6">
            <p className="text-gray-500 text-[0.85rem] leading-[1.9] mb-4">
              نعمل على تقديم مجموعة متنوعة من أماكن الضيافة التي تجمع بين الجودة
              والموقع المميز والخدمات المتكاملة، لنضمن لضيوفنا تجربة إقامة مريحة تناسب
              احتياجاتهم.
            </p>

            <p className="text-gray-900 font-bold text-[0.95rem] leading-[1.8] mb-8">
              سواء كنت تبحث عن إقامة قصيرة أو رحلة استجمام، نوفر لك خيارات متعددة
              للحجز بسهولة وأمان.
            </p>

            <div>
              <a
                href="#about"
                className="btn-primary inline-flex items-center gap-2 px-10 py-3.5 text-[13px]"
              >
                <ExternalLinkIcon className="w-3.5 h-3.5" />
                <span>اقرا المزيد</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
