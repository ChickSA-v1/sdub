import { LocationIcon, ClockIcon, CalendarIcon, PhoneIcon } from "./icons";

export default function TopBar() {
  return (
    <div className="bg-primary text-white text-sm">
      <div className="container-main flex items-center justify-between py-2.5">
        {/* Right side - Location */}
        <div className="flex items-center gap-2">
          <LocationIcon className="w-4 h-4" />
          <span>18 شارع لقمان، خميس مشيط</span>
        </div>

        {/* Center - Time & Date */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2">
            <ClockIcon className="w-4 h-4" />
            <span>10:10 صباحا</span>
          </div>
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4" />
            <span>3 سبتمبر 2024</span>
          </div>
        </div>

        {/* Left side - Phone */}
        <div className="flex items-center gap-2" dir="ltr">
          <PhoneIcon className="w-4 h-4" />
          <span>+966535037497</span>
        </div>
      </div>
    </div>
  );
}
