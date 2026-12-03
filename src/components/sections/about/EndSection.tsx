import Link from "next/link";

const designPrinciples = [
  {
    title: "A sense of place",
    description:
      "Architecture that takes its cues from light, weather and landscape, with a considered relationship between shelter and openness.",
  },
  {
    title: "An everyday ease",
    description:
      "Rooms that work together. Materials that feel good to live with. Comfort that does not need to announce itself.",
  },
  {
    title: "Space to make it yours",
    description:
      "The flexibility to explore how you gather, work, rest and retreat, and to let those choices shape the home.",
  },
];

export default function EndSection() {
  return (
    <section className="w-full">
      {/* Band 1: Your Life Comes First (#F5F2EA Warm Cream Surface) */}
      <div className="w-full bg-[#F5F2EA]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[48px] px-[24px] py-[88px] md:px-[112px] md:py-[128px] lg:flex-row lg:gap-[112px]">
          {/* Left Editorial Copy */}
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[504px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              Your life comes first
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
              No two lives should have to look the same.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Perhaps you want a room filled with books. A table that always has
              space for one more. Or a sheltered place to sit and watch the
              rain. The details are different because the people are different.
            </p>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              That is why the idea of a custom home matters to us. It allows the
              conversation to begin with your life, rather than with someone
              else’s assumptions.
            </p>

            <Link
              href="/projects"
              className="group mt-[4px] inline-flex flex-col items-start gap-[12px]"
            >
              <span className="inline-flex items-center gap-[32px]">
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#39412F] transition-opacity duration-200 group-hover:opacity-70">
                  Explore the custom home
                </span>
                <span className="font-['Inter'] text-[22px] font-normal leading-none text-[#737766] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </span>
              <span className="h-[1px] w-full bg-[#737766]" />
            </Link>
          </div>

          {/* Right Portrait Image + Caption */}
          <div className="flex w-full flex-1 flex-col items-start gap-[16px]">
            <div className="h-[460px] w-full overflow-hidden bg-[#CBCDBD]/50 sm:h-[580px] lg:h-[680px]">
              <img
                src="about/3.webp"
                alt="Steaming cup of tea on a wooden windowsill overlooking misty hills"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              The familiar pleasures of a day that is your own.
            </p>
          </div>
        </div>
      </div>

      {/* Band 2: Thoughtful by Design (#EBE8DD Warm Sand Surface) */}
      <div className="w-full bg-[#EBE8DD]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-[56px] px-[24px] pt-[48px] pb-[80px] md:px-[64px] md:pt-[64px] md:pb-[96px] lg:gap-[64px]">
          {/* Framed Wide Villa Architecture Banner */}
          <div className="h-[320px] w-full overflow-hidden bg-[#CBCDBD] sm:h-[440px] lg:h-[520px]">
            <img
              src="about/4.webp"
              alt="Custom stone and timber hillside villa nestled in the Nilgiris"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Two-Column Design Philosophy Grid */}
          <div className="flex flex-col items-start justify-between gap-[48px] md:px-[48px] lg:flex-row lg:gap-[112px]">
            {/* Left Heading Block */}
            <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[456px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
                Thoughtful by design
              </span>

              <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[44px] text-[#6E7C2F] md:text-[56px] md:leading-[61.48px]">
                The quiet work of getting it right.
              </h2>

              <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                Design is not only what you see. It is how naturally a home
                supports the ordinary business of living.
              </p>
            </div>

            {/* Right Stacked Principles */}
            <div className="flex w-full flex-1 flex-col items-start gap-[24px]">
              {designPrinciples.map((item) => (
                <div
                  key={item.title}
                  className="flex w-full flex-col items-start gap-[16px]"
                >
                  <div className="h-[1px] w-full bg-[#CBCDBD]" />
                  <h3 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[26px] font-light leading-[34px] text-[#6E7C2F] md:text-[30px] md:leading-[38px]">
                    {item.title}
                  </h3>
                  <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Band 3: Closing CTA (#39412F Deep Olive Surface) */}
      <div className="w-full bg-[#39412F]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-[48px] px-[24px] py-[80px] md:px-[112px] md:py-[96px] lg:flex-row lg:items-center lg:gap-[128px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[616px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
              A shared way of looking at life
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[40px] font-light leading-[48px] text-[#FFFDF5] md:text-[58px] md:leading-[67.84px]">
              If this feels like you, let’s talk.
            </h2>
          </div>

          <div className="flex w-full flex-1 flex-col items-start gap-[32px]">
            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
              There is no need for a finished plan. Bring your questions, your
              hopes and your own idea of a quieter life. We would be glad to
              hear them.
            </p>

            <Link
              href="/enquire"
              className="group inline-flex flex-col items-start gap-[12px]"
            >
              <span className="inline-flex items-center gap-[32px]">
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#FFFDF5] transition-opacity duration-200 group-hover:opacity-75">
                  Begin your story
                </span>
                <span className="font-['Inter'] text-[22px] font-normal leading-none text-[#D5D9C9] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </span>
              <span className="h-[1px] w-full bg-[#737766]" />
            </Link>

            <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]">
              STILL AT WILLINGDON / OOTY
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}