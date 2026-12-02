export default function HeroSecTwo() {
  return (
    <section className="w-full bg-[#F5F2EA]">
      {/* Band 1: A Place to Call Your Own & The Heritage */}
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[64px] px-[24px] pt-[80px] pb-[72px] md:px-[112px] md:pt-[112px] md:pb-[96px]">
        {/* Top Two-Column Intro */}
        <div className="flex flex-col items-start justify-between gap-[40px] lg:flex-row lg:gap-[80px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[660px]">
            <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              A place to call your own
            </span>
            <h2 className="max-w-[590px] font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[44px] text-[#6E7C2F] md:text-[56px] md:leading-[62.4px]">
              There are places you visit. And places you belong to.
            </h2>
          </div>

          <div className="flex flex-1 flex-col items-start gap-[24px] lg:pt-[64px]">
            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[26px] text-[#737766] md:text-[16px]">
              There are places that make you pause. Places where the air feels
              different, mornings are quiet and the trees seem to have been
              waiting for you.
            </p>
            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[26px] text-[#737766] md:text-[16px]">
              Places that ask nothing of you. Except to slow down. Still at
              Willingdon is one such place.
            </p>
          </div>
        </div>

        {/* Heritage Divider Row */}
        <div className="flex flex-col items-start gap-[36px] pt-[24px]">
          <div className="h-[1px] w-full bg-[#CBCDBD]" />

          <div className="flex w-full flex-col items-start gap-[28px] md:flex-row md:items-center md:gap-[48px]">
            <div className="w-[128px] shrink-0">
              <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
                The heritage
              </span>
            </div>

            <div className="h-[240px] w-full shrink-0 overflow-hidden bg-[#CBCDBD]/40 sm:w-[358px]">
              <img
                src="/home/2.webp"
                alt="Historic estate cottage surrounded by greenery"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="flex-1 font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-[28px] italic font-normal leading-[36px] text-[#6E7C2F] md:text-[36px] md:leading-[42px]">
              Some places have a history. Others have a presence.
            </p>
          </div>
        </div>
      </div>

      {/* Band 2: The Woods */}
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[48px] px-[24px] pt-[32px] pb-[96px] md:pl-[64px] md:pr-[112px] md:pt-[48px] md:pb-[128px] lg:flex-row lg:gap-[112px]">
        {/* Left Tall Portrait Image + Caption */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[16px] lg:w-[616px]">
          <div className="h-[480px] w-full overflow-hidden bg-[#CBCDBD]/40 sm:h-[640px] lg:h-[750px]">
            <img
              src="/home/3.webp"
              alt="Misty forest canopy in the Nilgiris"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[9px] font-normal uppercase tracking-[0.16em] text-[#737766]">
            THE LANDSCAPE ISN’T DESIGNED. IT IS DISCOVERED.
          </p>
        </div>

        {/* Right Copy Block */}
        <div className="flex flex-1 flex-col items-start gap-[32px]">
          <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
            The woods
          </span>

          <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[40px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
            Let nature <br />
            take its time.
          </h2>

          <div className="flex flex-col gap-[24px]">
            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Here, the trees are older than the homes will ever be. Mist moves
              through them. Rain falls softly on them. Birdsong begins the
              morning.
            </p>
            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              You don’t have to go looking for nature. It is outside your
              window. Around your home. Part of your everyday life. Here, the
              landscape isn’t designed. It is discovered.
            </p>
          </div>
        </div>
      </div>

      {/* Band 3: Full-Width Living Room Banner + The Idea of Home */}
      <div className="w-full">
        {/* Full-Bleed Interior Image */}
        <div className="w-full overflow-hidden bg-[#CBCDBD]/40">
          <img
            src="/home/4.webp"
            alt="Warm estate living room overlooking misty forest windows"
            className="block h-[420px] w-full object-cover sm:h-[560px] lg:h-[717px]"
          />
        </div>

        {/* Bottom Two-Column Copy */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-[40px] px-[24px] pt-[64px] pb-[88px] md:px-[112px] md:pt-[80px] md:pb-[112px] lg:flex-row lg:gap-[128px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[540px]">
            <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              The idea of home
            </span>
            <h2 className="font-[family-name:var(--font-newsreader),_'Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[66.56px]">
              Home should make life easier.
            </h2>
          </div>

          <div className="flex flex-1 flex-col items-start gap-[20px]">
            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Not bigger. Not busier. Not more impressive. Just easier. A room
              that catches the morning light. A comfortable chair beside a
              window. A kitchen where friends linger long after dinner. A
              veranda where you can sit through the rain. A garden that doesn’t
              need to be perfect.
            </p>
            <p className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              A home that lets you breathe. Because comfort is one of life’s
              greatest luxuries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}