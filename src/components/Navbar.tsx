"use client";

import { useState } from "react";
import { MenuIcon } from "./icons";

const navLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "عنا", href: "/about" },
  { label: "اكتشف", href: "/explore" },
  { label: "تواصل معنا", href: "/contact" },
  { label: "المقالات", href: "/articles" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-cream sticky top-0 z-50 shadow-nav">
      <div className="container-main flex items-center justify-between py-4">
        {/* Right side - Hamburger + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-primary"
            aria-label="القائمة"
          >
            <MenuIcon className="w-6 h-6" />
          </button>

          {/* Logo placeholder */}
          <div className="flex flex-col items-center">
            <span className="text-primary font-bold text-xl leading-tight tracking-wide">
              سـدو بوتيك
            </span>
            <span className="text-primary text-[10px] font-medium tracking-[0.25em] uppercase">
              SDU BOUTIQUE
            </span>
          </div>
        </div>

        {/* Center - Nav Links (desktop) */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-700 font-medium text-sm hover:text-primary transition-colors relative
                  after:absolute after:bottom-[-4px] after:right-0 after:w-0 after:h-[2px] after:bg-primary
                  after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Left side - Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="btn-primary text-xs px-5 py-2.5">
            تسجيل الدخول
          </button>
          <button className="btn-outline text-xs px-5 py-2.5">
            انشاء حساب
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-primary/10 bg-cream pb-4">
          <ul className="container-main flex flex-col gap-3 pt-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-gray-700 font-medium text-sm py-2 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="flex gap-3 pt-2">
              <button className="btn-primary text-xs px-5 py-2.5 flex-1">
                تسجيل الدخول
              </button>
              <button className="btn-outline text-xs px-5 py-2.5 flex-1">
                انشاء حساب
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
