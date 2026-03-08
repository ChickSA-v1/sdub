export default function PlacesSection() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-main">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          {/* Right side — Text content */}
          <div className="flex-1 pt-0 lg:pt-4">
            <h2 className="text-[1.5rem] lg:text-[1.85rem] font-bold text-gray-900 mb-5 leading-[1.5]">
              أماكن ضيافة تمنحك تجربة إقامة مميزة
            </h2>

            <p className="text-gray-500 text-[0.85rem] leading-[1.9] mb-8">
              منصتنا تساعدك على اكتشاف وحجز أماكن ضيافة مميزة في مواقع مختلفة،
              <br />
              مع تجربة حجز سهلة وخيارات إقامة متنوعة تناسب احتياجاتك.
            </p>

            <p className="text-gray-500 text-[0.85rem] leading-[1.9] mb-6">
              نوفر مجموعة من أماكن الضيافة المصممة بعناية
              <br />
              لتقدم للضيوف تجربة إقامة مريحة تجمع بين الموقع
              <br />
              المميز والخدمات المتكاملة.
            </p>

            <p className="text-gray-500 text-[0.85rem] leading-[1.9]">
              نوفر مجموعة من أماكن الضيافة المصممة بعناية لتقدم للضيوف
              <br />
              تجربة إقامة مريحة تجمع بين الموقع المميز والخدمات المتكاملة.
            </p>
          </div>

          {/* Left side — Images composition */}
          <div className="flex-1 relative">
            <div className="flex flex-col items-center lg:items-start gap-0 relative">
              {/* Large image — bottom left */}
              <div
                className="w-full lg:w-[75%] h-[350px] lg:h-[420px] rounded-2xl overflow-hidden"
                style={{
                  backgroundImage: "url('/images/places-1.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#7A8A6E",
                }}
              />

              {/* Smaller overlapping image — top right, overlaps the large image */}
              <div
                className="w-[55%] lg:w-[50%] h-[200px] lg:h-[240px] rounded-2xl overflow-hidden
                  absolute top-[40%] left-[45%] lg:left-[48%] border-4 border-cream shadow-lg"
                style={{
                  backgroundImage: "url('/images/places-2.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#8B6F5E",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
