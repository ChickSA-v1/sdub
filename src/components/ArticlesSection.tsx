"use client";

import { ArrowLeftIcon, ArrowRightIcon, ClockIcon } from "./icons";
import SectionBadge from "./SectionBadge";

const articles = [
  {
    image: "/images/article-1.jpg",
    date: "الاثنين، 8 مايو",
    title: "دليل اختيار مكان الإقامة المثالي أثناء السفر",
    desc: "اختيار مكان الإقامة المناسب يعد أحد أهم عوامل نجاح أي رحلة. فمكان الضيافة لا يوفر فقط مكاناً للنوم، بل يساهم في راحتك وتجربتك الخاصة أثناء السفر.",
    color: "#A0917B",
  },
  {
    image: "/images/article-2.jpg",
    date: "الاثنين، 8 مايو",
    title: "لماذا يفضل المسافرون الإقامة في أماكن ضيافة مميزة؟",
    desc: "يبحث المسافرون دائماً عن أماكن إقامة توفر الراحة والخصوصية بالإضافة إلى موقع مناسب وخدمات عالية الجودة.",
    color: "#8B7B6B",
    author: {
      name: "سارة محسن",
      role: "نشرة واسطة",
      avatar: "/images/author-1.jpg",
    },
  },
  {
    image: "/images/article-3.jpg",
    date: "الاثنين، 8 مايو",
    title: "كيف تجعل تجربة الإقامة أكثر راحة أثناء السفر؟",
    desc: "تحديد الأنشطة والأماكن التي ستزورونها يوفر عليك الوقت......",
    color: "#7A8A6E",
  },
  {
    image: "/images/article-4.jpg",
    date: "الاثنين، 8 مايو",
    title: "أهمية الموقع عند اختيار مكان الإقامة",
    desc: "قرب المكان من المعالم المهمة الإقامة في موقع مركزي يوفر وقت التنقل سهولة الوصول...",
    color: "#C4A882",
  },
];

function ArticleCard({ article }: { article: (typeof articles)[0] }) {
  return (
    <div className="flex-1 min-w-0">
      {/* Image */}
      <div
        className="w-full h-[180px] rounded-xl overflow-hidden mb-3"
        style={{
          backgroundImage: `url('${article.image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: article.color,
        }}
      />

      {/* Date */}
      <div className="flex items-center gap-1.5 text-gray-400 text-[0.7rem] mb-2">
        <ClockIcon className="w-3 h-3" />
        <span>{article.date}</span>
      </div>

      {/* Title */}
      <h3 className="text-gray-900 font-bold text-[0.85rem] leading-[1.6] mb-2">
        {article.title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-[0.72rem] leading-[1.8]">
        {article.desc}
      </p>

      {/* Author (optional) */}
      {article.author && (
        <div className="flex items-center gap-2.5 mt-3">
          <div
            className="w-9 h-9 rounded-full overflow-hidden"
            style={{
              backgroundImage: `url('${article.author.avatar}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundColor: "#C4A882",
            }}
          />
          <div>
            <p className="text-gray-400 text-[0.65rem]">{article.author.role}</p>
            <p className="text-gray-900 font-bold text-[0.72rem]">
              {article.author.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ArticlesSection() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-main">
        {/* Header row */}
        <div className="flex items-center justify-between mb-6">
          <SectionBadge text="مقالات" />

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
        <p className="text-gray-500 text-[0.85rem] leading-[1.85] mb-8 max-w-2xl mr-0 ml-auto text-right">
          اقرأ أحدث المقالات والنصائح حول الصحة والجمال والخدمات الطبية
          <br />
          لمساعدتك في اختيار أفضل مزود خدمة بسهولة وثقة.
        </p>

        {/* Articles grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {articles.map((article, i) => (
            <ArticleCard key={i} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
