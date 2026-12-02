import Link from "next/link";

export default function HomeSecTwo() {
  return (
    <section className="w-full">
      {/* Band 1: The Custom Home (#EBE8DD Sand Surface) */}
      <div className="w-full bg-[#EBE8DD]">
        <div className="mx-auto flex max-w-[1440px] flex-col">
          {/* Framed Estate Architecture Image */}
          <div className="px-[24px] pt-[48px] md:px-[64px] md:pt-[64px]">
            <div className="h-[360px] w-full overflow-hidden bg-[#D5D9C9] sm:h-[500px] lg:h-[650px]">
              <img
                src="home/5.webp"
                alt="Custom hillside villa surrounded by lush Nilgiri greenery"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Two-Column Editorial Copy + CTA */}
          <div className="flex flex-col items-start justify-between gap-[40px] px-[24px] pt-[64px] pb-[88px] md:px-[112px] md:pt-[80px] md:pb-[112px] lg:flex-row lg:gap-[96px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[540px]">
              <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
                The custom home
              </span>

              <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
                Why live in someone else’s idea of home?
              </h2>

              <Link
                href="/enquire"
                className="group mt-[4px] inline-flex min-h-6 flex-col items-start gap-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39412F]"
              >
                <span className="inline-flex items-center gap-[32px]">
                  <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase tracking-[0.14em] text-[#39412F] transition-opacity duration-200 group-hover:opacity-70">
                    Enquire about your home
                  </span>
                  <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[20px] font-normal leading-none text-[#737766] transition-transform duration-200 group-hover:translate-x-[4px]">
                    →
                  </span>
                </span>
                <span className="h-[1px] w-full bg-[#737766]" />
              </Link>
            </div>

            <div className="flex flex-1 flex-col items-start gap-[20px]">
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[30px] text-[#737766] md:text-[16px] md:leading-[32px]">
                Every family has its own rhythm. Every person has their own way
                of living. So here, your villa doesn’t begin with a floor plan.
                It begins with you.
              </p>
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[30px] text-[#737766] md:text-[16px] md:leading-[32px]">
                How you wake. How you entertain. Where you read. Where you work.
                Where you gather. Where you retreat. Your home is then shaped
                around the life you want to live.
              </p>
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[30px] text-[#737766] md:text-[16px] md:leading-[32px]">
                Designed for you. Built for you. Yours in every sense.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Band 2: The Privilege (#39412F Deep Olive Surface) */}
      <div className="w-full bg-[#39412F]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[56px] px-[24px] py-[80px] md:p-[112px] lg:flex-row lg:gap-[112px]">
          <div className="flex w-full flex-col items-start gap-[28px] lg:w-[600px]">
            <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#D5D9C9]">
              The privilege
            </span>

            <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#FFFDF5] md:text-[56px] md:leading-[66.56px]">
              Privilege isn’t always about having more.
            </h2>

            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
              Sometimes it is about having what most people no longer have.
            </p>

            <p className="font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-[34px] italic font-normal leading-[42px] text-[#FFFDF5] md:text-[46px] md:leading-[55.2px]">
              Time. Space. Silence. Privacy.
            </p>

            <div className="h-[1px] w-[48px] bg-[#737766]" />

            <p className="max-w-[511px] font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
              A view that cannot be built. Trees that cannot be bought. A
              morning without an appointment. An evening without a schedule. The
              privilege of living at your own pace.
            </p>
          </div>

          <div className="h-[460px] w-full shrink-0 overflow-hidden bg-[#293326] sm:h-[580px] lg:h-[666px] lg:w-[496px]">
            <img
              src="home/6.webp"
              alt="Misty fern and eucalyptus leaves in the Nilgiris"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Band 3 & 4: The Simple Pleasures & The Luxury of Space (#F5F2EA Cream Surface) */}
      <div className="w-full bg-[#F5F2EA]">
        {/* Band 3: The Simple Pleasures */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[28px] px-[24px] pt-[88px] pb-[72px] md:px-[112px] md:pt-[144px] md:pb-[112px]">
          <div className="flex w-full flex-col items-center gap-[48px] lg:flex-row lg:gap-[112px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[20px] lg:w-[600px]">
              <div className="h-[440px] w-full overflow-hidden bg-[#D5D9C9]/50 sm:h-[580px] lg:h-[672px]">
                <img
                  src="home/7.webp"
                  alt="Steaming cup of tea beside a wooden window overlooking misty hills"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[9px] font-normal uppercase tracking-[0.16em] text-[#737766]">
                NOTHING REMARKABLE. AND YET, SOMEHOW, EVERYTHING.
              </p>
            </div>

            <div className="flex flex-1 flex-col items-start gap-[28px]">
              <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
                The simple pleasures
              </span>

              <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
                Life doesn’t have to be extraordinary.
              </h2>

              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                A walk after breakfast. Tea while the mist comes down. A book
                on a rainy afternoon. Friends around a table. A fire on a cold
                evening. The sound of rain on the roof.
              </p>

              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                Nothing remarkable. And yet, somehow, everything. Perhaps this
                is what living well really means.
              </p>
            </div>
          </div>
        </div>

        {/* Band 4: The Luxury of Space */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[64px] px-[24px] pb-[88px] md:px-[112px] md:pb-[128px]">
          <div className="h-[1px] w-full bg-[#D5D9C9]" />

          <div className="flex w-full flex-col items-center justify-between gap-[48px] lg:flex-row lg:gap-[128px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[520px]">
              <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
                The luxury of space
              </span>

              <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
                Space to be alone. Space to be together.
              </h2>

              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                A quiet corner for solitude. Generous room for friends. A
                garden. A veranda. A study or a music room.
              </p>

              <p className="font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-[26px] italic font-normal leading-[34px] text-[#6E7C2F] md:text-[30px] md:leading-[36px]">
                Privacy is a luxury that never goes out of style.
              </p>
            </div>

            <div className="flex w-full flex-1 flex-col items-start gap-[20px]">
              <div className="h-[320px] w-full overflow-hidden bg-[#D5D9C9]/50 sm:h-[408px]">
                <img
                  src="home/8.webp"
                  alt="Timber veranda chair overlooking misty hills after rain"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[9px] font-normal uppercase tracking-[0.16em] text-[#737766]">
                ROOM TO GATHER. ROOM TO RETREAT.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}