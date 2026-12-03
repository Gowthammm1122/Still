export default function Hero() {
  return (
    <section className="w-full bg-[#F5F2EA]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-[40px] px-[24px] pt-[64px] pb-[56px] md:px-[112px] md:pt-[96px] md:pb-[80px] lg:flex-row lg:items-end lg:gap-[128px]">
        {/* Left Display Headline Block */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[680px]">
          <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
            Contact / We would be glad to hear from you
          </span>

          <h1 className="max-w-[703px] font-['Newsreader_9pt',_'Newsreader',_serif] text-[46px] font-light leading-[52px] text-[#6E7C2F] sm:text-[68px] sm:leading-[74px] lg:text-[84px] lg:leading-[91.16px]">
            A quieter life
            <br />
            begins with hello.
          </h1>
        </div>

        {/* Right Copy & Location Metadata */}
        <div className="flex flex-1 flex-col items-start gap-[24px] lg:pb-[8px]">
          <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
            A question about a home. A wish to see the woods. Or simply a
            feeling that there might be another way to live. There is no wrong
            place to begin.
          </p>

          <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#737766]">
            STILL AT WILLINGDON / OOTY
          </span>
        </div>
      </div>
    </section>
  );
}