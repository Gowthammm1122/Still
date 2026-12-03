const pillars = [
  {
    title: "A place, not a backdrop",
    description:
      "The landscape has its own character. The role of a home is to belong to it, rather than compete with it.",
  },
  {
    title: "A home, not a formula",
    description:
      "Every life has a different rhythm. Good design starts by making space for the person who will live there.",
  },
  {
    title: "Comfort, not spectacle",
    description:
      "The most meaningful luxury is often the least conspicuous: warmth, quiet, privacy and a sense of ease.",
  },
];

export default function MidSection() {
  return (
    <section className="w-full">
      {/* Upper Cream Surface (#F5F2EA): Three Pillars + The Landscape Leads */}
      <div className="w-full bg-[#F5F2EA]">
        {/* Band 1: Three Philosophy Pillars */}
        <div className="mx-auto flex max-w-[1440px] flex-col gap-[40px] px-[24px] pb-[80px] md:px-[112px] md:pb-[112px]">
          <div className="h-[1px] w-full bg-[#CBCDBD]" />

          <div className="grid grid-cols-1 gap-[40px] md:grid-cols-3 md:gap-[64px]">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col items-start gap-[20px]"
              >
                <h3 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[26px] font-light leading-[34px] text-[#6E7C2F] md:text-[30px] md:leading-[38px]">
                  {pillar.title}
                </h3>
                <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Band 2: The Landscape Leads */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[48px] px-[24px] pb-[96px] md:pl-[64px] md:pr-[112px] md:pb-[128px] lg:flex-row lg:gap-[112px]">
          {/* Left Portrait Image + Caption */}
          <div className="flex w-full shrink-0 flex-col items-start gap-[16px] lg:w-[616px]">
            <div className="h-[460px] w-full overflow-hidden bg-[#D5D9C9]/50 sm:h-[600px] lg:h-[720px]">
              <img
                src="about/2.webp"
                alt="Dew-covered fern fronds and eucalyptus leaves in Ooty"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              An invitation to look closer, not build louder.
            </p>
          </div>

          {/* Right Copy Block */}
          <div className="flex flex-1 flex-col items-start gap-[28px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              The landscape leads
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
              Some things are better left to nature.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              The character of the Nilgiris is not something to recreate. It is
              something to notice. The depth of the woods. The changing light.
              The way the mist makes a familiar view feel new again.
            </p>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Our philosophy is to begin with what is already here, and to
              consider how each home can sit lightly, quietly and thoughtfully
              within its setting.
            </p>

            <p className="font-['Cormorant_Garamond',_serif] text-[28px] italic font-normal leading-[36px] text-[#6E7C2F] md:text-[36px] md:leading-[40px]">
              To belong, rather than overwhelm.
            </p>
          </div>
        </div>
      </div>

      {/* Band 3: Dark Olive Banner (#434B39) */}
      <div className="w-full bg-[#434B39]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center px-[24px] py-[72px] md:px-[112px] md:py-[96px]">
          <div className="flex w-full max-w-[780px] flex-col items-center gap-[32px]">
            <span className="self-start font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
              The things we make room for
            </span>

            <h2 className="w-full text-center font-['Cormorant_Garamond',_serif] text-[42px] italic font-normal leading-[50px] text-[#FFFDF5] sm:text-[56px] sm:leading-[64px] lg:text-[68px] lg:leading-[80.5px]">
              Time. Space. Silence. Privacy.
            </h2>

            <div className="h-[1px] w-[48px] bg-[#A39366]" />

            <p className="max-w-[730px] text-center font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
              Not as a list of amenities. As a way of being at home. A little
              less noise. A little less hurry. A little more room for what
              matters to you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}