import Link from "next/link";
import Logo from "./Logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(201,168,76,0.1)] bg-black">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-3 md:items-start">
            <Link href="/" className="flex items-center gap-3">
              <Logo size={30} />
              <span className="text-sm font-semibold tracking-widest text-white uppercase">
                Streicher<span className="text-gold"> Digital</span>
              </span>
            </Link>
            <p className="text-xs text-white/35 tracking-wide max-w-[220px] text-center md:text-left leading-relaxed">
              Professional web presence for local businesses.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:justify-end">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs tracking-widest text-white/40 uppercase hover:text-[#C9A84C] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-[rgba(201,168,76,0.08)] pt-6 flex flex-col items-center gap-2 md:flex-row md:justify-between">
          <p className="text-xs text-white/25 tracking-wide">
            &copy; {new Date().getFullYear()} Streicher Digital. All rights reserved.
          </p>
          <p className="text-xs text-white/25 tracking-wide">
            <a href="mailto:info@streicherdigital.com" className="hover:text-[#C9A84C] transition-colors">
              info@streicherdigital.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
