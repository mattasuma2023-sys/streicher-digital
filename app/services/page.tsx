"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Search, Zap, BarChart, Mail, ShieldCheck, RefreshCw } from "lucide-react";
import { SpotlightCursor } from "@/components/ui/spotlight-cursor";

function RevealOnScroll({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.75s ease, transform 0.75s cubic-bezier(0.22,1,0.36,1)`,
      transitionDelay: `${delay}ms`,
    }}>
      {children}
    </div>
  );
}

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description: "Custom-built websites designed around your brand, your audience, and your goals. No templates. No shortcuts.",
    features: ["Custom responsive design", "Next.js / React stack", "CMS integration", "Performance optimized"],
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "With the majority of traffic coming from mobile, we ensure your site looks and performs flawlessly on every device.",
    features: ["Fully responsive layout", "Touch-optimized UI", "Fast mobile load times", "Cross-browser tested"],
  },
  {
    icon: Search,
    title: "SEO Foundation",
    description: "Every site we build includes a solid technical SEO foundation so search engines can find and rank your business.",
    features: ["Semantic HTML structure", "Meta & OG tags", "Sitemap & robots.txt", "Core Web Vitals optimization"],
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed matters. We optimize every site to load fast, reduce bounce rate, and deliver a smooth user experience.",
    features: ["Image optimization", "Code splitting", "Caching strategies", "Lighthouse score 90+"],
  },
  {
    icon: Mail,
    title: "Contact & Lead Forms",
    description: "Custom contact forms with email notifications so you never miss a lead — connected directly to your inbox.",
    features: ["SMTP email delivery", "Spam protection", "Auto-responders", "Form validation"],
  },
  {
    icon: BarChart,
    title: "Analytics Integration",
    description: "Know exactly how visitors interact with your site. We set up Google Analytics so you can make data-driven decisions.",
    features: ["Google Analytics 4", "Conversion tracking", "Custom events", "Monthly reporting"],
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description: "Your site stays online, secure, and fast. We deploy on enterprise-grade infrastructure with SSL and uptime monitoring.",
    features: ["SSL certificate", "Vercel deployment", "99.9% uptime", "DDoS protection"],
  },
  {
    icon: RefreshCw,
    title: "Ongoing Maintenance",
    description: "Websites need care. We offer ongoing support packages to keep your site updated, secure, and running perfectly.",
    features: ["Monthly updates", "Content changes", "Bug fixes", "Priority support"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-black pt-36 pb-24 px-6 md:px-8 overflow-hidden">
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
        <div aria-hidden className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[rgba(201,168,76,0.04)] blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Services</span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl leading-[1.1]">
              Everything You Need<br />
              <span className="text-gradient-gold">To Win Online</span>
            </h1>
            <p className="mt-6 text-white/50 leading-relaxed max-w-2xl md:text-lg">
              From initial design to ongoing maintenance, we provide end-to-end web solutions
              tailored specifically for local businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-[#030303] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <RevealOnScroll key={s.title} delay={i * 60}>
                <div className="group relative rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-7 transition-all duration-300 hover:border-[rgba(201,168,76,0.3)] hover:-translate-y-1 overflow-hidden h-full">
                  <SpotlightCursor size={200} />
                  <div className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[rgba(201,168,76,0.2)] transition-colors group-hover:border-[#C9A84C]" />
                  <div className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[rgba(201,168,76,0.2)] transition-colors group-hover:border-[#C9A84C]" />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C] transition-all group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.08)]">
                      <s.icon size={17} />
                    </div>
                    <h3 className="mb-2.5 text-sm font-semibold tracking-wide text-white">{s.title}</h3>
                    <p className="text-xs text-white/40 leading-relaxed mb-5">{s.description}</p>
                    <ul className="mt-auto space-y-1.5">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-[11px] text-white/35">
                          <span className="h-px w-3 bg-[rgba(201,168,76,0.4)]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-black py-24 px-6 md:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Not sure what you need?
          </h2>
          <p className="mt-4 text-white/45 text-sm leading-relaxed">
            Tell us about your business and we&apos;ll recommend the right solution.
          </p>
          <Link
            href="/contact"
            className="group relative overflow-hidden mt-8 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-8 py-3.5 text-sm font-semibold text-black tracking-wide transition-all duration-300 hover:shadow-[0_0_32px_rgba(201,168,76,0.35)]"
          >
            <span className="absolute inset-0 bg-[#E8D5A3] -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative flex items-center gap-2">
              Get a Free Consultation <ArrowRight size={14} />
            </span>
          </Link>
        </RevealOnScroll>
      </section>
    </>
  );
}
