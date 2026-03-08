const stats = [
  { number: "+100", label: "ألف ضيف" },
  { number: "+25", label: "مشروع ضيافة" },
  { number: "+10", label: "سنوات خبرة" },
];

const features = [
  {
    num: "1",
    title: "إقامة متفردة",
    desc: "خصوصية تامة تحيط بكم وتصميم يعكس الطابع الأصيل والرفاهية.",
  },
  {
    num: "2",
    title: "كرم الضيافة",
    desc: "خدمة أُقدم بشغف، أُعنى بالتفاصيل لمنحكم تجربة لا تُنسى.",
  },
  {
    num: "3",
    title: "جودة السكن",
    desc: "مساحات ومرافق عصرية صُممت لتأخذ بكم إلى أقصى درجات الراحة.",
  },
  {
    num: "4",
    title: "رحابة الاستقبال",
    desc: "فريق محترف يستقبلكم بروح الضيافة السعودية الأصيلة.",
  },
];

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="flex flex-col lg:flex-row-reverse">
        {/* Right side — Dark content overlay (RTL: flex-row-reverse puts this on the right) */}
        <div className="w-full lg:w-[62%] bg-primary-dark">
          <div className="px-6 lg:px-10 xl:px-14 py-10 lg:py-12">
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 lg:gap-4 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 rounded-xl px-3 py-5 lg:py-6 text-center"
                >
                  <div className="text-white text-[2rem] lg:text-[2.75rem] font-extrabold leading-none" dir="ltr">
                    {stat.number}
                  </div>
                  <div className="text-white/60 text-[0.75rem] mt-2 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Features row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6">
              {features.map((feature) => (
                <div key={feature.num} className="text-white">
                  <div className="text-white/30 text-[0.7rem] font-bold mb-1">
                    {feature.num}
                  </div>
                  <h4 className="font-bold text-[0.88rem] mb-1.5">{feature.title}</h4>
                  <p className="text-white/50 text-[0.7rem] leading-[1.75]">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Left side — Background image (RTL: flex-row-reverse puts this on the left) */}
        <div
          className="w-full lg:w-[38%] min-h-[250px] lg:min-h-0"
          style={{
            backgroundImage: "url('/images/stats-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "#7A8A6E",
          }}
        />
      </div>
    </section>
  );
}
