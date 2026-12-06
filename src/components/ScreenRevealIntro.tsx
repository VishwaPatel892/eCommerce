"use client";

import { useEffect, useState } from "react";

// Full-screen champagne-gold overlay that smoothly slides upward from
// bottom to top over ~2 seconds to unveil the AURELLE homepage underneath.
export default function ScreenRevealIntro() {
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Prevent scrolling while the intro screen is covering the page
    document.body.style.overflow = "hidden";

    // Trigger upward translateY(-100%) right after mount
    const startTimer = setTimeout(() => {
      setIsLifting(true);
    }, 120);

    // Re-enable scrolling and remove overlay after the 2s reveal finishes
    const endTimer = setTimeout(() => {
      document.body.style.overflow = "";
      setIsDone(true);
    }, 2200);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (isDone) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-transform duration-[2000ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isLifting ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #F5E8D7 0%, #E9D8C5 45%, #C9A97E 100%)",
      }}
    >
      {/* Subtle soft golden glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#B89565]/30 via-transparent to-[#FFFCF8]/30" />

      <div className="relative text-center">
        <span className="font-serif-luxury block text-4xl font-semibold tracking-[0.35em] text-[#30251F] sm:text-5xl">
          AURELLE
        </span>
        <span className="mt-2 block text-xs font-medium tracking-[0.3em] text-[#5C493E] uppercase">
          Fine Jewellery
        </span>
      </div>
    </div>
  );
}
