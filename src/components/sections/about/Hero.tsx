"use client";

export default function Hero() {
  const handleScrollToPhilosophy = () => {
    const target = document.getElementById("our-philosophy");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: 700, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full">
      {/* Upper 700px Forest Hero Banner */}
      <div className="relative h-[560px] w-full overflow-hidden bg-[#434B39] md:h-[700px]">
        {/* Background Image Placeholder (Replace src with your misty woods photo) */}
        <img
          src="about/1.webp"
          alt="Misty ancient forest trees in Ooty, The Nilgiris"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Directional Gradient Overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(25, 30, 22, 0.68) 0%, rgba(25, 30, 22, 0.25) 55%, rgba(25, 30, 22, 0.06) 100%)",
          }}
        />

        {/* Bottom Vignette */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(25, 30, 22, 0) 0%, rgba(25, 30, 22, 0.42) 100%)",
          }}
        />

        {/* Hero Overlay Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-[24px] pt-[112px] pb-[40px] md:px-[112px] md:pt-[160px] md:pb-[48px]">
          <div className="flex max-w-[810px] flex-col items-start gap-[24px] md:gap-[32px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
              About us / A way of seeing
            </span>

            <h1 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[46px] font-light leading-[52px] text-[#FFFDF5] sm:text-[68px] sm:leading-[74px] lg:text-[84px] lg:leading-[91.16px]">
              A different measure
              <br />
              of a good life.
            </h1>
          </div>

          {/* Bottom Bar */}
          <div className="flex w-full items-center justify-between">
            <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[2.4px] text-[#FFFDF5]">
              OOTY / THE NILGIRIS
            </span>

            <button
              type="button"
              onClick={handleScrollToPhilosophy}
              className="group inline-flex cursor-pointer items-center gap-[14px] font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#FFFDF5] transition-opacity duration-200 hover:opacity-75 focus:outline-none"
            >
              <span>OUR PHILOSOPHY</span>
              <span className="text-[14px] leading-none transition-transform duration-300 group-hover:translate-y-[3px]">
                ↓
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Lower Philosophy Intro Band (#F5F2EA Warm Cream Surface) */}
      <div id="our-philosophy" className="w-full bg-[#F5F2EA]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-[40px] px-[24px] py-[80px] md:p-[112px] lg:flex-row lg:gap-[112px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[616px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              Still at Willingdon
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
              We believe a home should give you more of your life back.
            </h2>
          </div>

          <div className="flex flex-1 flex-col items-start gap-[24px] lg:pt-[40px]">
            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Not more to manage. Not more to keep up with. More time to spend
              well. More space to be yourself. More of the small, unhurried
              moments that make a day feel like your own.
            </p>
            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Still at Willingdon is an expression of that belief. Custom homes
              in the woods of Ooty, imagined for people who value privacy,
              everyday comfort and a closer relationship with the natural world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}