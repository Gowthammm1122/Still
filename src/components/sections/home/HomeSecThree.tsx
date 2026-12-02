import Link from "next/link";

export default function HomeSecThree() {
  return (
    <section className="w-full">
      {/* Band 1: The Nilgiris (#EBE8DD Warm Sand Surface) */}
      <div className="w-full bg-[#EBE8DD]">
        {/* Full-Bleed Misty Mountain Banner */}
        <div className="h-[360px] w-full overflow-hidden bg-[#CBCDBD]/50 sm:h-[480px] lg:h-[600px]">
          <img
            src="/home/9.webp"
            alt="Misty rolling mountain ridges of the Nilgiris"
            className="block h-full w-full object-cover"
          />
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-col">
          {/* Two-Column Editorial Copy */}
          <div className="flex flex-col items-start justify-between gap-[40px] px-[24px] pt-[64px] pb-[88px] md:px-[112px] md:pt-[80px] md:pb-[112px] lg:flex-row lg:gap-[112px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[560px]">
              <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
                The Nilgiris
              </span>
              <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
                Where the air has always felt a little freer.
              </h2>
            </div>

            <div className="flex flex-1 flex-col items-start gap-[24px]">
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                For generations, people have come to the Nilgiris to leave
                something behind. The heat. The noise. The hurry. They came for
                the cool mountain air and stayed for something harder to
                describe. A feeling of escape. Of distance. Of ease.
              </p>
              <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                Perhaps that is why the Nilgiris have never really gone out of
                fashion. Some places simply know how to endure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Band 2 & 3: The Location & The Ownership (#F5F2EA Warm Cream Surface) */}
      <div className="w-full bg-[#F5F2EA]">
        {/* Band 2: The Location · Ooty */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[48px] px-[24px] py-[88px] md:pl-[112px] md:pr-[64px] md:py-[128px] lg:flex-row lg:gap-[96px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[512px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              The location · Ooty
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
              A little away from it all. Not too far from anything.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              There is a particular pleasure in being away without being
              isolated. The town when you want it. The hills when you don’t. A
              morning in Ooty. An afternoon at home. A drive through the
              Nilgiris. And then back to the quiet of your own woods.
            </p>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              The best kind of distance is the one you can choose.
            </p>

            <div className="h-[1px] w-full bg-[#CBCDBD]" />

            <div className="flex w-full items-center justify-between">
              <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#39412F]">
                OOTY
              </span>
              <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#39412F]">
                THE NILGIRIS
              </span>
              <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#39412F]">
                YOUR OWN WOODS
              </span>
            </div>
          </div>

          <div className="h-[460px] w-full shrink-0 overflow-hidden bg-[#CBCDBD]/50 sm:h-[620px] lg:h-[740px] lg:w-[656px]">
            <img
              src="home/10.webp"
              alt="Dappled sunlight on a winding road through eucalyptus woods in Ooty"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Band 3: The Ownership (Centered Closing Statement) */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-center px-[24px] pt-[40px] pb-[96px] md:px-[112px] md:pb-[128px]">
          <div className="flex max-w-[864px] flex-col items-center gap-[32px] text-center">
            {/* Vertical Hairline Accent */}
            <div className="h-[64px] w-[1px] bg-[#737766]" />

            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              The ownership
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[42px] font-light leading-[50px] text-[#6E7C2F] md:text-[68px] md:leading-[79.04px]">
              Some things are bought. Others are chosen.
            </h2>

            <div className="flex max-w-[680px] flex-col items-center gap-[24px]">
              <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                A home in Still at Willingdon is a choice. To live closer to
                nature. To value privacy. To make time for the things that
                matter. To give yourself and your family a place that can become
                part of your story.
              </p>
              <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                A place to return to. A place to grow into. A place to leave
                something of yourself behind. A home made for the life you
                choose.
              </p>
            </div>

            <Link
              href="/enquire"
              className="group mt-[8px] inline-flex flex-col items-start gap-[12px]"
            >
              <span className="inline-flex items-center gap-[32px]">
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.14em] text-[#39412F] transition-opacity duration-200 group-hover:opacity-70">
                  Begin your story
                </span>
                <span className="font-['Inter'] text-[20px] font-normal leading-none text-[#737766] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </span>
              <span className="h-[1px] w-full bg-[#737766]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}