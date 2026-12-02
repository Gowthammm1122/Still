"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function FormModal() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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
      message: "",
      consent: false,
    });
  };

  return (
    <section id="enquire" className="w-full bg-[#39412F]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-[56px] px-[24px] py-[80px] md:px-[112px] md:py-[112px] lg:flex-row lg:gap-[128px]">
        {/* Left Column: Editorial Headline & Location */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[32px] lg:w-[520px]">
          <span className="font-['Inter'] text-[10px] font-normal uppercase leading-[16px] tracking-[0.16em] text-[#D5D9C9]">
            ENQUIRE NOW
          </span>

          <h2 className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[42px] font-light leading-[48px] text-[#FFFDF5] md:text-[64px] md:leading-[72.8px]">
            Life was never meant to be this busy.
          </h2>

          <p className="font-['Inter'] text-[15px] font-normal leading-[28px] text-[#D5D9C9] md:text-[16px]">
            Perhaps all we really need is a place that allows us to remember.
          </p>

          <div className="h-[1px] w-[48px] bg-[#A39366]" />

          <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#D5D9C9]">
            STILL AT WILLINGDON / OOTY
          </span>
        </div>

        {/* Right Column: Register Your Interest Form */}
        <div className="flex w-full flex-1 flex-col items-start gap-[32px]">
          <h3 className="font-['Cormorant_Garamond',_serif] text-[32px] font-normal leading-[40px] text-[#FFFDF5] md:text-[36px]">
            Register your interest
          </h3>

          {submitted ? (
            <div className="flex w-full flex-col items-start gap-[24px] border border-[#D5D9C9]/30 p-[32px] md:p-[40px]">
              <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#A39366]">
                ENQUIRY RECEIVED
              </span>
              <p className="font-['Newsreader_9pt',_'Newsreader',_serif] text-[30px] font-light leading-[38px] text-[#FFFDF5]">
                Thank you, {formData.name}. We will be in touch shortly.
              </p>
              <p className="font-['Inter'] text-[14px] font-normal leading-[24px] text-[#D5D9C9]">
                Our team at Still at Willingdon has received your details and
                will reach out to discuss your idea of home.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-[8px] inline-flex h-[48px] cursor-pointer items-center justify-center bg-[#F4F1E8] px-[28px] font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#39412F] transition-opacity duration-200 hover:opacity-90"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col items-start gap-[32px]"
            >
              {/* NAME * */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="enquiry-name"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#D5D9C9]"
                >
                  NAME *
                </label>
                <div className="flex h-[44px] w-full flex-col justify-between">
                  <input
                    id="enquiry-name"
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
                  htmlFor="enquiry-email"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#D5D9C9]"
                >
                  EMAIL *
                </label>
                <div className="flex h-[44px] w-full flex-col justify-between">
                  <input
                    id="enquiry-email"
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
                  htmlFor="enquiry-phone"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#D5D9C9]"
                >
                  PHONE
                </label>
                <div className="flex h-[44px] w-full flex-col justify-between">
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Your phone number"
                    className="w-full bg-transparent font-['Cormorant_Garamond',_serif] text-[22px] font-normal text-[#FFFDF5] placeholder:text-[#D5D9C9]/60 focus:outline-none md:text-[24px]"
                  />
                  <div className="h-[1px] w-full bg-[#D5D9C9]/40" />
                </div>
              </div>

              {/* MESSAGE */}
              <div className="flex w-full flex-col items-start gap-[16px]">
                <label
                  htmlFor="enquiry-message"
                  className="font-['Inter'] text-[9px] font-normal uppercase tracking-[0.16em] text-[#D5D9C9]"
                >
                  MESSAGE
                </label>
                <div className="flex h-[96px] w-full flex-col justify-between">
                  <textarea
                    id="enquiry-message"
                    rows={2}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us a little about your idea of home"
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
                <span className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.16em] text-[#39412F]">
                  ENQUIRE NOW
                </span>
                <span className="font-['Inter'] text-[22px] font-normal leading-none text-[#39412F] transition-transform duration-200 group-hover:translate-x-[4px]">
                  →
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}