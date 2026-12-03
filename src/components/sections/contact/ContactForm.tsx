"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

const interestOptions = [
  "Arrange a visit",
  "Request a callback",
  "Explore a custom home",
  "General enquiry",
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Arrange a visit",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.consent) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      interest: "Arrange a visit",
      message: "",
      consent: false,
    });
  };

  return (
    <section className="w-full bg-[#39412F]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-[56px] px-[24px] py-[72px] md:px-[112px] md:py-[80px] lg:flex-row lg:gap-[112px]">
        {/* Left Column: Editorial Intro + Woods Image */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[32px] lg:w-[448px]">
          <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[2.6px] text-[#D5D9C9]">
            Take the first step
          </span>

          <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[42px] font-light leading-[48px] text-[#FFFDF5] md:text-[56px] md:leading-[63.6px]">
            Tell us what brings you here.
          </h2>

          <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
            Share a little about your idea of home. Or let us know if you would
            prefer to start with a visit or a conversation.
          </p>

          {/* Woods Portrait Placeholder (448x390) */}
          <div className="h-[320px] w-full overflow-hidden bg-[#293326] sm:h-[390px]">
            <img
              src="contact/1.png"
              alt="Misty forest trees and mossy undergrowth in Ooty"
              className="h-full w-full object-cover"
            />
          </div>

          <span className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]">
            A LITTLE CLOSER TO THE LIFE YOU CHOOSE.
          </span>

          <div className="h-[1px] w-[48px] bg-[#A39366]" />

          <p className="font-['Inter'] text-[12px] font-normal leading-[20px] text-[#D5D9C9]">
            Your details are shared for this conversation. Please avoid
            including sensitive personal information in your message.
          </p>
        </div>

        {/* Right Column: Begin a Conversation Form */}
        <div className="flex w-full flex-1 flex-col items-start gap-[28px]">
          <div className="flex w-full items-baseline justify-between gap-[16px]">
            <h3 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[30px] font-light leading-[38px] text-[#FFFDF5] md:text-[36px]">
              Begin a conversation
            </h3>
            <span className="font-['Inter'] text-[9px] font-normal text-[#D5D9C9]">
              * Required
            </span>
          </div>

          {submitted ? (
            <div className="flex w-full flex-col items-start gap-[24px] border border-[#D5D9C9]/30 p-[32px] md:p-[40px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#A39366]">
                ENQUIRY SENT · {formData.interest.toUpperCase()}
              </span>
              <p className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[30px] font-light leading-[38px] text-[#FFFDF5]">
                Thank you, {formData.name}. We look forward to speaking with
                you.
              </p>
              <p className="font-['Inter'] text-[14px] font-normal leading-[24px] text-[#D5D9C9]">
                Our team at Still at Willingdon will review your message and
                reach out shortly to confirm next steps.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-[8px] inline-flex h-[48px] cursor-pointer items-center justify-center bg-[#F4F1E8] px-[28px] font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#39412F] transition-opacity duration-200 hover:opacity-90"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col items-start gap-[28px]"
            >
              {/* NAME * */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="contact-name"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]"
                >
                  NAME *
                </label>
                <div className="flex h-[44px] w-full flex-col justify-between">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your full name"
                    className="w-full bg-transparent font-['Cormorant_Garamond',_serif] text-[22px] font-normal text-[#FFFDF5] placeholder:text-[#D5D9C9]/60 focus:outline-none md:text-[24px]"
                  />
                  <div className="h-[1px] w-full bg-[#D5D9C9]/40" />
                </div>
              </div>

              {/* EMAIL * */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="contact-email"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]"
                >
                  EMAIL *
                </label>
                <div className="flex h-[44px] w-full flex-col justify-between">
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Your email address"
                    className="w-full bg-transparent font-['Cormorant_Garamond',_serif] text-[22px] font-normal text-[#FFFDF5] placeholder:text-[#D5D9C9]/60 focus:outline-none md:text-[24px]"
                  />
                  <div className="h-[1px] w-full bg-[#D5D9C9]/40" />
                </div>
              </div>

              {/* PHONE */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="contact-phone"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]"
                >
                  PHONE
                </label>
                <div className="flex h-[44px] w-full flex-col justify-between">
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Country code and phone number"
                    className="w-full bg-transparent font-['Cormorant_Garamond',_serif] text-[22px] font-normal text-[#FFFDF5] placeholder:text-[#D5D9C9]/60 focus:outline-none md:text-[24px]"
                  />
                  <div className="h-[1px] w-full bg-[#D5D9C9]/40" />
                </div>
              </div>

              {/* ENQUIRY INTEREST * */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="contact-interest"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]"
                >
                  ENQUIRY INTEREST *
                </label>
                <div className="relative flex h-[44px] w-full flex-col justify-between">
                  <div className="relative flex w-full items-center">
                    <select
                      id="contact-interest"
                      required
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="w-full cursor-pointer appearance-none bg-transparent pr-[28px] font-['Cormorant_Garamond',_serif] text-[22px] font-normal text-[#FFFDF5] focus:outline-none md:text-[24px]"
                    >
                      {interestOptions.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-[#39412F] text-[#FFFDF5]"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 h-[16px] w-[16px] text-[#D5D9C9]" />
                  </div>
                  <div className="h-[1px] w-full bg-[#D5D9C9]/40" />
                </div>

                {/* Interactive Quick-Select Helper Line */}
                <p className="font-['Inter'] text-[10px] font-normal leading-[16px] text-[#D5D9C9]">
                  Or choose:{" "}
                  {interestOptions.slice(1).map((opt, idx) => (
                    <span key={opt}>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, interest: opt })
                        }
                        className="cursor-pointer underline-offset-4 transition-colors hover:text-[#FFFDF5] hover:underline"
                      >
                        {opt}
                      </button>
                      {idx < interestOptions.slice(1).length - 1 && " · "}
                    </span>
                  ))}
                </p>
              </div>

              {/* MESSAGE */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="contact-message"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.18em] text-[#D5D9C9]"
                >
                  MESSAGE
                </label>
                <div className="flex h-[112px] w-full flex-col justify-between">
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your idea of home, or your preferred visit dates"
                    className="w-full resize-none bg-transparent font-['Cormorant_Garamond',_serif] text-[22px] font-normal text-[#FFFDF5] placeholder:text-[#D5D9C9]/60 focus:outline-none md:text-[24px]"
                  />
                  <div className="h-[1px] w-full bg-[#D5D9C9]/40" />
                </div>
              </div>

              {/* Consent Checkbox */}
              <label className="flex w-full cursor-pointer items-start gap-[14px] select-none">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({ ...formData, consent: e.target.checked })
                  }
                  className="sr-only"
                />
                <span
                  className={`mt-[2px] flex h-[16px] w-[16px] shrink-0 items-center justify-center border transition-colors duration-200 ${
                    formData.consent
                      ? "border-[#F4F1E8] bg-[#F4F1E8] text-[#39412F]"
                      : "border-[#D5D9C9] bg-transparent"
                  }`}
                >
                  {formData.consent && <Check className="h-[12px] w-[12px]" />}
                </span>
                <span className="flex-1 font-['Inter'] text-[12px] font-normal leading-[20px] text-[#D5D9C9]">
                  I consent to being contacted about Still at Willingdon and to
                  the use of my details for this enquiry.
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex h-[56px] w-full cursor-pointer items-center justify-between bg-[#F4F1E8] px-[24px] transition-colors duration-200 hover:bg-[#FFFDF5]"
              >
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.18em] text-[#39412F]">
                  SEND ENQUIRY
                </span>
                <span className="font-['Inter'] text-[22px] font-normal leading-none text-[#39412F] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </button>

              {/* Appointment Notice */}
              <p className="font-['Inter'] text-[10px] font-normal leading-[16px] text-[#D5D9C9]">
                A visit begins with an appointment. Please wait for confirmation
                before making travel arrangements.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}