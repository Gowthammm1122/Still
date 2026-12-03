"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "The Nilgiris", href: "/the-nilgiris" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full bg-[#F5F2EA] border-b border-[#39412F]/10">
            <div className="mx-auto flex h-24 md:h-28 max-w-[1440px] items-center justify-between px-6 md:px-16">
                {/* Brand Logo (Replace /logo.svg if your filename is .png or inside a subfolder) */}
                <Link href="/" className="relative flex items-center shrink-0">
                    <Image
                        src="/logo/logo.svg"
                        alt="Still at Wellington"
                        width={115}
                        height={56}
                        priority
                        className="h-12 md:h-14 w-auto object-contain"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="font-['Inter'] text-[10px] font-normal uppercase tracking-[0.14em] text-[#39412F] transition-opacity duration-200 hover:opacity-65"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Link
                        href="/enquire"
                        className="inline-flex h-10 items-center justify-center border border-[#A39366] px-6 font-['Inter'] text-[10px] font-normal uppercase tracking-[0.14em] text-[#39412F] transition-colors duration-200 hover:bg-[#39412F] hover:border-[#39412F] hover:text-[#F5F2EA]"
                    >
                        Enquire Now
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    aria-label="Toggle Menu"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="flex md:hidden items-center justify-center p-2 text-[#39412F]"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {mobileOpen && (
                <div className="md:hidden bg-[#F5F2EA] border-t border-[#39412F]/10 px-6 py-6 flex flex-col gap-5">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="font-['Inter'] text-[11px] font-normal uppercase tracking-[0.14em] text-[#39412F]"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/enquire"
                        onClick={() => setMobileOpen(false)}
                        className="mt-1 inline-flex h-10 w-fit items-center justify-center border border-[#A39366] px-6 font-['Inter'] text-[11px] font-normal uppercase tracking-[0.14em] text-[#39412F]"
                    >
                        Enquire Now
                    </Link>
                </div>
            )}
        </header>
    );
}