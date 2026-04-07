"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 border-b border-[rgba(201,168,76,0.12)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="transition-transform duration-300 group-hover:scale-105">
            <Logo size={32} />
          </div>
          <span className="text-sm font-semibold tracking-[0.2em] text-white uppercase">
            Streicher<span className="text-[#C9A84C]"> Digital</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-4 py-2 text-xs tracking-widest uppercase transition-colors duration-200 ${
                pathname === link.href
                  ? "text-[#C9A84C]"
                  : "text-white/50 hover:text-white"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute bottom-0 left-4 right-4 h-px bg-[#C9A84C]" />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="group relative overflow-hidden rounded-sm border border-[#C9A84C] px-5 py-2 text-xs font-semibold text-[#C9A84C] tracking-widest uppercase transition-all duration-300 hover:text-black"
          >
            <span className="absolute inset-0 -translate-x-full bg-[#C9A84C] transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative">Get Started</span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-[rgba(201,168,76,0.1)] bg-black/98 px-6 pb-8 pt-5">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 py-3 text-xs tracking-widest uppercase border-b border-[rgba(255,255,255,0.05)] transition-colors ${
                  pathname === link.href
                    ? "text-[#C9A84C]"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-4 inline-block rounded-sm border border-[#C9A84C] px-5 py-3 text-center text-xs font-semibold text-[#C9A84C] tracking-widest uppercase hover:bg-[#C9A84C] hover:text-black transition-all duration-200"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
