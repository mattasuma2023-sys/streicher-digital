import Link from "next/link";
import Logo from "./Logo";
import { ArrowUpRight } from "lucide-react";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(201,168,76,0.08)] bg-[#020202] overflow-hidden">
      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-3/4"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }}
      />

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3 w-fit group">
              <div className="transition-transform duration-300 group-hover:scale-105">
                <Logo size={28} />
              </div>
              <span className="text-xs font-semibold tracking-[0.2em] text-white uppercase">
                Streicher<span className="text-[#C9A84C]"> Digital</span>
              </span>
            </Link>
            <p className="text-xs text-white/30 leading-relaxed max-w-[200px]">
              Professional web presence for local businesses ready to compete.
            </p>
            <a
              href="mailto:info@streicherdigital.com"
              className="group flex items-center gap-1.5 text-xs text-[#C9A84C]/60 hover:text-[#C9A84C] transition-colors w-fit"
            >
              info@streicherdigital.com
              <ArrowUpRight size={11} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Nav */}
          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/20">Navigation</p>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-1.5 text-xs tracking-widest text-white/35 uppercase hover:text-[#C9A84C] transition-colors w-fit"
                >
                  <span className="h-px w-3 bg-[rgba(201,168,76,0.3)] transition-all duration-300 group-hover:w-5 group-hover:bg-[#C9A84C]" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CTA block */}
          <div className="flex flex-col gap-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">Start a Project</p>
            <p className="text-xs text-white/30 leading-relaxed">
              Ready to build something exceptional? Let&apos;s talk about your goals.
            </p>
            <Link
              href="/contact"
              className="group relative overflow-hidden rounded-sm border border-[#C9A84C] px-5 py-2.5 text-center text-xs font-semibold text-[#C9A84C] tracking-widest uppercase w-fit transition-all duration-300 hover:text-black"
            >
              <span className="absolute inset-0 -translate-x-full bg-[#C9A84C] transition-transform duration-300 group-hover:translate-x-0" />
              <span className="relative">Get in Touch</span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[rgba(201,168,76,0.06)] flex flex-col gap-2 md:flex-row md:justify-between items-center">
          <p className="text-[10px] text-white/20 tracking-widest">
            &copy; {new Date().getFullYear()} Streicher Digital. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
            <p className="text-[10px] text-white/15 tracking-widest">Designed &amp; Built by Streicher Digital</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
