import { HeartIcon, PlayIcon, TimerIcon } from "./icons";

interface ImageCardProps {
  index: number;
  variant?: "large" | "small";
}

export default function ImageCard({ index, variant = "large" }: ImageCardProps) {
  const isLarge = variant === "large";

  return (
    <div
      className={`carousel-card relative overflow-hidden rounded-card shadow-card group
        ${isLarge ? "w-[320px] lg:w-[360px] h-[420px] lg:h-[480px]" : "w-[200px] lg:w-[220px] h-[180px] lg:h-[200px]"}`}
    >
      {/* Placeholder background — replace with real images */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: index === 0 ? "#8B7B6E" : index === 1 ? "#5A8A9A" : "#7A6B50",
          backgroundImage: `url('/images/hero-${index + 1}.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/40" />

      {/* Top overlay — labels */}
      <div className="absolute top-3 right-3 left-3 flex items-start justify-between">
        <div className="bg-black/30 backdrop-blur-sm rounded-lg px-2.5 py-1.5 text-white">
          <div className="font-bold text-[10px] leading-tight">مساحة نص</div>
          <div className="text-[9px] opacity-75 mt-0.5">مساحة نـــــــص</div>
        </div>
        {isLarge && (
          <div className="w-7 h-7 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <div className="w-4.5 h-4.5 rounded-full bg-gray-700 border border-gray-600" style={{ width: 18, height: 18 }} />
          </div>
        )}
      </div>

      {/* Bottom overlay — timer + heart */}
      <div className="absolute bottom-3 right-3 left-3 flex items-end justify-between">
        <div className="flex items-center gap-1.5 bg-primary/70 backdrop-blur-sm text-white rounded-full px-2.5 py-1">
          <span className="text-[10px] font-medium" dir="ltr">2h 4m 52s</span>
          <TimerIcon className="w-3 h-3" />
        </div>
        <button className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors">
          <HeartIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center play button */}
      <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary transition-all group-hover:scale-110">
        <PlayIcon className="w-4.5 h-4.5" style={{ width: 18, height: 18 }} />
      </button>
    </div>
  );
}
