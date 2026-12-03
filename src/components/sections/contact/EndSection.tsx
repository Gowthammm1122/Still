const visitNotes = [
  {
    title: "Before you travel",
    description:
      "Share your preferred dates and how you plan to arrive, so the visit can be discussed around your journey.",
  },
  {
    title: "For the hills",
    description:
      "Bring comfortable shoes and a light layer. Mountain weather can change, and the roads deserve an unhurried pace.",
  },
  {
    title: "While you are here",
    description:
      "Leave room to walk, look and ask questions. A home is as much about how a place feels as how it looks.",
  },
];

const faqLeft = [
  {
    question: "Can I visit before deciding?",
    answer:
      "A visit is a good place to begin. Choose “Arrange a visit” in your enquiry and share any preferred dates. Please wait for your appointment and directions to be confirmed before travelling.",
  },
  {
    question: "Do I need a design brief already?",
    answer:
      "Not at all. A few thoughts about how you want to live are enough. We can begin with your questions and explore what a custom home might mean for you.",
  },
];

const faqRight = [
  {
    question: "Can I request a callback instead?",
    answer:
      "Yes. Choose “Request a callback” as your enquiry interest, include your phone number and let us know a convenient time and time zone in your message.",
  },
  {
    question: "What should I include in my enquiry?",
    answer:
      "Tell us whether you are exploring a home, planning a visit or simply looking for more context. Any thoughts on your lifestyle or travel plans will help shape the conversation.",
  },
];

export default function EndSection() {
  return (
    <section className="w-full">
      {/* Band 1: Find Us / Ooty · The Nilgiris (#F5F2EA Warm Cream Surface) */}
      <div className="w-full bg-[#F5F2EA]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-[48px] px-[24px] py-[80px] md:p-[112px] lg:flex-row lg:gap-[112px]">
          {/* Left Portrait Image + Caption */}
          <div className="flex w-full shrink-0 flex-col items-start gap-[16px] lg:w-[552px]">
            <div className="h-[440px] w-full overflow-hidden bg-[#CBCDBD]/50 sm:h-[560px] lg:h-[650px]">
              <img
                src="contact/2.png"
                alt="Sun-dappled road winding through tall eucalyptus trees in Ooty"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-['Inter'] text-[9px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#737766]">
              The journey slows before you arrive.
            </p>
          </div>

          {/* Right Arrival & Visit Details */}
          <div className="flex w-full flex-1 flex-col items-start gap-[28px]">
            <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
              Find us / Ooty · The Nilgiris
            </span>

            <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[44px] text-[#6E7C2F] md:text-[56px] md:leading-[63.6px]">
              Come with a little time to spare.
            </h2>

            <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              Still at Willingdon is in Ooty, in the Nilgiris. To keep your
              arrival unhurried, arrange a visit first. Directions and meeting
              details can then be shared for your appointment.
            </p>

            {/* Three Hairline-Separated Notes */}
            <div className="flex w-full flex-col items-start gap-[24px] pt-[4px]">
              {visitNotes.map((note) => (
                <div
                  key={note.title}
                  className="flex w-full flex-col items-start gap-[12px]"
                >
                  <div className="h-[1px] w-full bg-[#CBCDBD]" />
                  <h3 className="font-['Cormorant_Garamond',_serif] text-[26px] font-normal leading-[32px] text-[#39412F] md:text-[30px]">
                    {note.title}
                  </h3>
                  <p className="font-['Inter'] text-[12px] font-normal leading-[24px] text-[#737766] md:text-[13px]">
                    {note.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Band 2: Before We Begin FAQ (#EBE8DD Warm Sand Surface) */}
      <div className="w-full bg-[#EBE8DD]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[48px] px-[24px] py-[72px] md:px-[112px] md:py-[96px] lg:gap-[56px]">
          {/* Header Row */}
          <div className="flex w-full flex-col items-start justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[112px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[24px] lg:w-[616px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#737766]">
                A few things you may be wondering
              </span>
              <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[38px] font-light leading-[44px] text-[#6E7C2F] md:text-[56px] md:leading-[61.48px]">
                Before we begin.
              </h2>
            </div>

            <p className="flex-1 font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
              There is no need to have it all figured out. These are a few
              useful starting points.
            </p>
          </div>

          {/* 2-Column FAQ Grid */}
          <div className="grid w-full grid-cols-1 gap-[40px] lg:grid-cols-2 lg:gap-[64px]">
            {/* Left FAQ Column */}
            <div className="flex flex-col items-start gap-[40px]">
              {faqLeft.map((item) => (
                <div
                  key={item.question}
                  className="flex w-full flex-col items-start gap-[20px]"
                >
                  <div className="h-[1px] w-full bg-[#CBCDBD]" />
                  <h3 className="font-['Cormorant_Garamond',_serif] text-[26px] font-normal leading-[34px] text-[#39412F] md:text-[30px] md:leading-[36px]">
                    {item.question}
                  </h3>
                  <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>

            {/* Right FAQ Column */}
            <div className="flex flex-col items-start gap-[40px]">
              {faqRight.map((item) => (
                <div
                  key={item.question}
                  className="flex w-full flex-col items-start gap-[20px]"
                >
                  <div className="h-[1px] w-full bg-[#CBCDBD]" />
                  <h3 className="font-['Cormorant_Garamond',_serif] text-[26px] font-normal leading-[34px] text-[#39412F] md:text-[30px] md:leading-[36px]">
                    {item.question}
                  </h3>
                  <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#737766] md:text-[16px]">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Band 3: Closing Editorial Note (#F5F2EA Warm Cream Surface) */}
      <div className="w-full bg-[#F5F2EA]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[24px] px-[24px] py-[56px] md:px-[112px] md:py-[64px]">
          <div className="h-[48px] w-[1px] bg-[#737766]" />
          <p className="text-center font-['Cormorant_Garamond',_serif] text-[28px] italic font-normal leading-[36px] text-[#6E7C2F] md:text-[36px]">
            No hurry. Just a good place to start.
          </p>
        </div>
      </div>
    </section>
  );
}