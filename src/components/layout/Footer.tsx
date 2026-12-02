import Link from "next/link";
import Image from "next/image";

const sitemapLinks = [
  { label: "The Estate", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Experiences", href: "/experiences" },
  { label: "Ooty & The Nilgiris", href: "/the-nilgiris" },
  { label: "Gallery", href: "/gallery" },
  { label: "Enquire", href: "/enquire" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#2C3828] text-[#C8C9B8]">
      {/* Upper Footer Content */}
      <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-20 md:py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:gap-0">
          {/* Column 1: Light Brand Logo */}
          <div className="md:w-72 shrink-0">
            <Link href="/" className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8C9B8]">
              <Image
                src="/logo/footerlogo.png"
                alt="Still at Wellington"
                width={120}
                height={87}
                className="h-14 md:h-16 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Column 2: SITEMAP */}
          <div className="md:w-52 shrink-0 flex flex-col gap-4">
            <h2 className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[9px] font-medium uppercase tracking-[0.18em] text-[#8E9A7B]">
              SITEMAP
            </h2>
            <nav aria-label="Footer" className="flex flex-col gap-2">
              {sitemapLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit min-h-6 inline-flex items-center font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-lg font-normal leading-snug text-[#C8C9B8] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8C9B8]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: FIND US */}
          <div className="md:w-72 flex flex-col gap-4">
            <h2 className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-[9px] font-medium uppercase tracking-[0.18em] text-[#8E9A7B]">
              FIND US
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <p className="font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-lg font-normal leading-snug text-[#C8C9B8]">
                  Still at Willingdon
                </p>
                <p className="font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-lg font-normal leading-snug text-[#C8C9B8]">
                  Ooty / The Nilgiris
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <a
                  href="https://www.wellingtonestate.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit min-h-6 inline-flex items-center font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-lg font-normal leading-snug text-[#C8C9B8] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8C9B8]"
                >
                  www.wellingtonestate.com
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit min-h-6 inline-flex items-center font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-lg font-normal leading-snug text-[#C8C9B8] transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8C9B8]"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Tagline Bar */}
      <div className="border-t border-[#4A5A3D]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row md:px-20">
          <span className="font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-sm font-normal text-[#8E9A7B]">
            Still at Willingdon
          </span>

          <span className="font-[family-name:var(--font-cormorant),_'Cormorant_Garamond',_serif] text-lg italic font-normal text-[#C8C9B8]">
            A quieter way of living.
          </span>

          <span className="font-[family-name:var(--font-inter),_'Inter',_sans-serif] text-xs font-normal text-[#8E9A7B]">
            © 2026
          </span>
        </div>
      </div>
    </footer>
  );
}