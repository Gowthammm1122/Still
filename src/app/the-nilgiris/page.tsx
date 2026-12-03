"use client";

import Link from "next/link";

const seasons = [
  {
    number: "01 / Brighter days",
    title: "Mornings made for wandering.",
    description:
      "In the warmer months, make the most of the early light and the open views. Keep a layer close for when the afternoon changes its mind.",
  },
  {
    number: "02 / The rains",
    title: "A softer, greener world.",
    description:
      "Rain deepens the greens and draws mist through the valleys. A sheltered veranda, a book and a warm cup of tea find their season.",
  },
  {
    number: "03 / Cooler months",
    title: "A reason to linger indoors.",
    description:
      "Crisp starts, cool evenings and the pleasure of coming home to warmth. Dress for the air, and allow the day to unfold at its own pace.",
  },
];

const outings = [
  {
    title: "Ooty’s gardens & town",
    description:
      "Explore the Botanical Garden, browse the town and make time for a tea stop. Let a simple outing remain a simple outing.",
  },
  {
    title: "The tea country",
    description:
      "Follow the changing contours of the tea landscape. Pause at a viewpoint, or seek out a local tea experience along the way.",
  },
  {
    title: "The mountain railway",
    description:
      "Experience the Nilgiri Mountain Railway as a journey in its own right. Check current services and book ahead before making plans.",
  },
];

export default function TheNilgirisPage() {
  const handleScrollToHills = () => {
    const target = document.getElementById("blue-mountains");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: 700, behavior: "smooth" });
    }
  };

  return (
    <main className="w-full overflow-x-hidden">
      {/* Band 1: Full-Bleed Nilgiris Hero Banner */}
      <section className="relative h-[560px] w-full overflow-hidden bg-[#39412F] md:h-[700px]">
        <img
          src="nilgiri/1.png"
          alt="Misty mountain valleys and forested slopes of The Nilgiris"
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

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-[24px] pt-[112px] pb-[40px] md:px-[112px] md:pt-[160px] md:pb-[48px]">
          <div className="flex max-w-[810px] flex-col items-start gap-[24px] md:gap-[32px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
              The Nilgiris / Our part of the world
            </span>

            <h1 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[46px] font-light leading-[52px] text-[#FFFDF5] sm:text-[68px] sm:leading-[74px] lg:text-[84px] lg:leading-[91.16px]">
              A little higher.
              <br />A little slower.
            </h1>
          </div>

          <div className="flex w-full items-center justify-between">
            <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[2.4px] text-[#FFFDF5]">
              OOTY / THE NILGIRIS
            </span>

            <button
              type="button"
              onClick={handleScrollToHills}
              className="group inline-flex cursor-pointer items-center gap-[14px] font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#FFFDF5] transition-opacity duration-200 hover:opacity-75 focus:outline-none"
            >
              <span>GET TO KNOW THE HILLS</span>
              <span className="text-[14px] leading-none transition-transform duration-300 group-hover:translate-y-[3px]">
                ↓
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Band 2, 3 & 4: Warm Cream Editorial Narrative (#F5F2EA) */}
      <div id="blue-mountains" className="w-full bg-[#F5F2EA]">
        {/* Band 2: Ooty / The Blue Mountains */}
        <section className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-[40px] px-[24px] py-[80px] md:p-[112px] lg:flex-row lg:gap-[112px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[616px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              Ooty / The blue mountains
            </span>
            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
              Not just a place to escape to. A place to return to.
            </h2>
          </div>

          <div className="flex flex-1 flex-col items-start gap-[24px] lg:pt-[40px]">
            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              There is a moment on the road into the Nilgiris when the air
              changes. The plains fall away. The turns become slower. The hills
              begin to set the pace.
            </p>
            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Around Ooty, tea-covered slopes, wooded folds and mist-softened
              views make an everyday landscape feel quietly extraordinary. This
              is the setting for Still at Willingdon. Not removed from life. Just
              closer to a different kind of it.
            </p>
          </div>
        </section>

        {/* Band 3: Tea Landscape Banner + A Life Around Ooty */}
        <section className="mx-auto flex max-w-[1440px] flex-col items-start gap-[48px] px-[24px] pb-[80px] md:px-[64px] md:pb-[96px]">
          <div className="flex w-full flex-col items-start gap-[16px]">
            <div className="h-[340px] w-full overflow-hidden bg-[#D5D9C9]/50 sm:h-[480px] lg:h-[600px]">
              <img
                src="nilgiri/2.png"
                alt="Sunrise over terraced tea plantations and misty hills in the Nilgiris"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              Tea landscapes of the Nilgiris · A view that changes with the
              light
            </p>
          </div>

          <div className="flex w-full flex-col items-start justify-between gap-[40px] md:px-[48px] lg:flex-row lg:gap-[112px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[24px] lg:w-[552px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
                A life around Ooty
              </span>
              <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[44px] text-[#6E7C2F] md:text-[54px] md:leading-[58.3px]">
                The town when you want it. The hills when you don’t.
              </h2>
            </div>

            <div className="flex flex-1 flex-col items-start gap-[24px]">
              <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                A morning for the market. A walk through a garden. Tea with a
                view. Then home, before the evening cool settles in. Mountain
                living is not always an adventure. Often, it is simply a gentler
                version of an ordinary day.
              </p>
              <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                Leave room for changing weather, a slower road and the pleasure
                of not filling every hour.
              </p>
            </div>
          </div>
        </section>

        {/* Band 4: A Landscape Alive */}
        <section className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[48px] px-[24px] pt-[24px] pb-[96px] md:pl-[112px] md:pr-[64px] md:pb-[128px] lg:flex-row lg:gap-[112px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[504px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              A landscape alive
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
              There is more here than meets the eye.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Beyond the tea gardens is a more intricate world. Shola woods
              tucked into the folds of the hills. Open grasslands. Ferns, mosses
              and a canopy full of small movements and birdsong.
            </p>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              The Nilgiris are home to remarkable biodiversity, from native
              birds to the Nilgiri langur. The privilege is to share a
              landscape, not to interrupt it. Watch quietly, keep your distance
              and leave the wild undisturbed.
            </p>

            <p className="font-['Cormorant_Garamond',_serif] text-[28px] italic font-normal leading-[36px] text-[#6E7C2F] md:text-[36px] md:leading-[40px]">
              The closer you look, the more there is to notice.
            </p>
          </div>

          <div className="flex w-full flex-1 flex-col items-start gap-[16px]">
            <div className="h-[460px] w-full overflow-hidden bg-[#D5D9C9]/50 sm:h-[580px] lg:h-[700px]">
              <img
                src="nilgiri/3.png"
                alt="Misty shola forest ferns and eucalyptus foliage"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              Shola country · A quieter world beneath the canopy
            </p>
          </div>
        </section>
      </div>

      {/* Band 5: The Seasons (#39412F Deep Olive Surface) */}
      <section className="w-full bg-[#39412F]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[48px] px-[24px] py-[80px] md:px-[112px] md:py-[96px] lg:gap-[64px]">
          <div className="flex w-full flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end lg:gap-[112px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[616px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
                The seasons
              </span>
              <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#FFFDF5] md:text-[56px] md:leading-[67.84px]">
                Never quite the same place twice.
              </h2>
            </div>

            <p className="flex-1 font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
              The hills have moods, not a single season. Light, rain and
              temperature change the way a day feels. Living here means learning
              to enjoy the differences.
            </p>
          </div>

          <div className="h-[1px] w-full bg-[#D5D9C9]/30" />

          <div className="grid w-full grid-cols-1 gap-[40px] md:grid-cols-3 md:gap-[64px]">
            {seasons.map((season) => (
              <div
                key={season.number}
                className="flex flex-col items-start gap-[24px]"
              >
                <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]">
                  {season.number}
                </span>
                <h3 className="font-['Cormorant_Garamond',_serif] text-[30px] font-normal leading-[36px] text-[#FFFDF5] md:text-[36px] md:leading-[40px]">
                  {season.title}
                </h3>
                <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
                  {season.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: The Everyday (#F5F2EA Warm Cream Surface) */}
      <section className="w-full bg-[#F5F2EA]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[48px] px-[24px] py-[88px] md:px-[112px] md:py-[128px] lg:flex-row lg:gap-[112px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[16px] lg:w-[600px]">
            <div className="h-[440px] w-full overflow-hidden bg-[#D5D9C9]/50 sm:h-[560px] lg:h-[660px]">
              <img
                src="nilgiri/4.png"
                alt="Steaming cup of tea beside an open wooden window overlooking misty hills"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              A slower morning is still a full morning.
            </p>
          </div>

          <div className="flex flex-1 flex-col items-start gap-[28px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              The everyday
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
              Less to rush towards. More to come home to.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              A favourite walking route. A place to buy flowers. The sound of
              rain while dinner is on. A life in the mountains is made from
              familiar things, enjoyed with a little more attention.
            </p>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              At Still at Willingdon, the idea is not to be on holiday forever.
              It is to make the everyday feel like something you would not want
              to leave behind.
            </p>

            <Link
              href="/about"
              className="group mt-[4px] inline-flex flex-col items-start gap-[12px]"
            >
              <span className="inline-flex items-center gap-[32px]">
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.18em] text-[#39412F] transition-opacity duration-200 group-hover:opacity-70">
                  Discover our idea of home
                </span>
                <span className="font-['Inter'] text-[22px] font-normal leading-none text-[#737766] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </span>
              <span className="h-[1px] w-full bg-[#737766]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Band 7: A Little Further Afield (#EBE8DD Warm Sand Surface) */}
      <section className="w-full bg-[#EBE8DD]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[48px] px-[24px] py-[80px] md:px-[112px] md:py-[96px]">
          <div className="flex w-full flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-end lg:gap-[112px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[616px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
                A little further afield
              </span>
              <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[65.72px]">
                Take the long way.
              </h2>
            </div>

            <p className="flex-1 font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              There is no need to see everything at once. A few ways to get to
              know the region, one unhurried outing at a time.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-[16px]">
            <div className="h-[280px] w-full overflow-hidden bg-[#D5D9C9] sm:h-[380px] lg:h-[440px]">
              <img
                src="nilgiri/5.png"
                alt="Stone trail winding through green hills in Ooty"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              Ooty and beyond · A region to discover at your own pace
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-[40px] md:grid-cols-3 md:gap-[64px]">
            {outings.map((outing) => (
              <div
                key={outing.title}
                className="flex flex-col items-start gap-[20px]"
              >
                <div className="h-[1px] w-full bg-[#D5D9C9]" />
                <h3 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[26px] font-light leading-[34px] text-[#39412F] md:text-[30px] md:leading-[38px]">
                  {outing.title}
                </h3>
                <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                  {outing.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 8: Getting Here / Ooty (#F5F2EA Warm Cream Surface) */}
      <section className="w-full bg-[#F5F2EA]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[48px] px-[24px] py-[88px] md:pl-[112px] md:pr-[64px] md:py-[128px] lg:flex-row lg:gap-[96px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[512px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              Getting here / Ooty
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[46px] text-[#6E7C2F] md:text-[56px] md:leading-[67.84px]">
              Let the journey be part of the arrival.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Road journeys into Ooty wind through the hills. Allow time for
              bends, weather and stops along the way. If you are arriving from
              outside the region, Coimbatore is a common onward gateway to the
              Nilgiris.
            </p>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Before setting out for Still at Willingdon, arrange your visit
              with us. We can discuss your travel plans and share directions for
              your appointment, without the guesswork.
            </p>

            <div className="h-[1px] w-full bg-[#D5D9C9]" />

            <p className="font-['Inter'] text-[12px] font-normal leading-[20px] text-[#737766]">
              Mountain conditions and local access can change. Check your route
              and current travel guidance before departure.
            </p>

            <Link
              href="/contact"
              className="group mt-[4px] inline-flex flex-col items-start gap-[12px]"
            >
              <span className="inline-flex items-center gap-[32px]">
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.18em] text-[#39412F] transition-opacity duration-200 group-hover:opacity-70">
                  Plan your visit
                </span>
                <span className="font-['Inter'] text-[22px] font-normal leading-none text-[#737766] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </span>
              <span className="h-[1px] w-full bg-[#737766]" />
            </Link>
          </div>

          <div className="h-[460px] w-full flex-1 overflow-hidden bg-[#D5D9C9]/50 sm:h-[620px] lg:h-[740px]">
            <img
              src="nilgiri/6.png"
              alt="Sun-dappled road winding through eucalyptus woods on the way to Ooty"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Band 9: Closing CTA (#39412F Deep Olive Surface) */}
      <section className="w-full bg-[#39412F]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-[48px] px-[24px] py-[80px] md:px-[112px] md:py-[96px] lg:flex-row lg:items-center lg:gap-[128px]">
          <div className="flex w-full shrink-0 flex-col items-start gap-[28px] lg:w-[616px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
              Come and feel the difference
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[40px] font-light leading-[48px] text-[#FFFDF5] md:text-[58px] md:leading-[65.72px]">
              Some places are better understood slowly.
            </h2>
          </div>

          <div className="flex w-full flex-1 flex-col items-start gap-[32px]">
            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
              Walk the woods. Take in the air. See whether life here feels like
              the life you have been imagining. We would be glad to help you
              plan a visit.
            </p>

            <Link
              href="/contact"
              className="group inline-flex flex-col items-start gap-[12px]"
            >
              <span className="inline-flex items-center gap-[32px]">
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.18em] text-[#FFFDF5] transition-opacity duration-200 group-hover:opacity-75">
                  Arrange a visit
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
      </section>
    </main>
  );
}