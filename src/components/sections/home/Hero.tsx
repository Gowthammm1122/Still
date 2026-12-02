"use client";

import Image from "next/image";


export default function HeroSection() {
  const handleScrollDown = () => {
    window.scrollBy({
      top: window.innerHeight - 112,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative h-[808px] w-full overflow-hidden bg-[#293326]">
      {/* Background Image Placeholder (Replace src with your Nilgiris landscape image) */}
      <img
        src="/home/1.webp"
        alt="Misty tea estates in Ooty, The Nilgiris"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Directional Gradient Overlay for Left Typography Legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(25, 30, 22, 0.58) 0%, rgba(25, 30, 22, 0.22) 48%, rgba(25, 30, 22, 0.05) 100%)",
        }}
      />

      {/* Bottom Vignette for Bottom Bar Legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(25, 30, 22, 0) 0%, rgba(25, 30, 22, 0.45) 100%)",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-[24px] pt-[120px] pb-[40px] md:px-[112px] md:pt-[192px]">
        {/* Upper-Left Brand Block */}
        <div className="flex flex-col items-start">
          {/* Eyebrow */}
          <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase tracking-[0.16em] text-[#FFFDF5]">
            STILL AT WILLINGDON · OOTY
          </p>

          {/* Large "Still" Wordmark */}
          <div className="mt-[24px] flex h-[160px] w-[280px] items-center justify-start md:h-[224px] md:w-[384px]">
            <Image
              src="/logo/herologo.svg"
              alt="Still"
              width={355}
              height={218}
              priority
              className="h-full w-auto object-contain object-left"
            />
          </div>

          {/* Tagline */}
          <h1 className="mt-[28px] max-w-[780px] font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[36px] font-light leading-[44px] text-[#FFFDF5] md:text-[48px] md:leading-[58.5px]">
            A quieter way of living.
          </h1>
        </div>

        {/* Bottom Metadata & Scroll Prompt Bar */}
        <div className="flex w-full items-center justify-between pt-[32px]">
          <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase tracking-[0.16em] text-[#FFFDF5]">
            OOTY / THE NILGIRIS
          </span>

          <button
            type="button"
            onClick={handleScrollDown}
            aria-label="Scroll down"
            className="group flex cursor-pointer items-center gap-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFDF5]"
          >
            <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[9px] font-normal uppercase tracking-[0.18em] text-[#FFFDF5] transition-opacity duration-200 group-hover:opacity-75">
              TAKE YOUR TIME
            </span>
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#FFFDF5]/50 font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[18px] font-normal text-[#FFFDF5] transition-all duration-300 group-hover:translate-y-[3px] group-hover:border-[#FFFDF5] group-hover:bg-[#FFFDF5]/10">
              ↓
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}