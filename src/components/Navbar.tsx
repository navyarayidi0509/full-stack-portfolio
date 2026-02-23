"use client";
import React, { useRef } from "react";

const navItems = ["Projects", "Skills", "Contact", "About"];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el && navRef.current) {
      const navbarHeight = navRef.current.offsetHeight;

      const y =
        el.getBoundingClientRect().top + window.pageYOffset - navbarHeight + 8;

      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f] backdrop-blur-md border-b border-gray-800 flex justify-between items-center px-6 md:px-8 h-16"
    >
      {/* Logo */}
      <div
        className="text-[#38bdf8] font-bold text-lg md:text-xl cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Navya
      </div>

      {/* Nav Buttons */}
      <nav className="flex gap-4 md:gap-8 text-sm md:text-base">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => handleScroll(item)}
            className="text-gray-300 hover:text-[#38bdf8] transition-colors"
          >
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
}
