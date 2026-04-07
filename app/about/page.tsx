"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Target, Heart, Lightbulb, Users } from "lucide-react";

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

const values = [
  { icon: Target,    title: "Results-Driven",  description: "Every design decision we make is tied to a business outcome — more leads, more trust, more growth." },
  { icon: Heart,     title: "Client-Focused",  description: "We treat every project as if it were our own business. Your success is genuinely our success." },
  { icon: Lightbulb, title: "Thoughtful Craft", description: "Clean code, purposeful design, and attention to every pixel. We don't cut corners." },
  { icon: Users,     title: "Long-Term Partner", description: "We don't disappear after launch. We're here to support, update, and grow with you." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-black pt-36 pb-24 px-6 md:px-8 overflow-hidden">
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
        <div aria-hidden className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[rgba(201,168,76,0.04)] blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">About Us</span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl leading-[1.1]">
              We Build Websites<br />
              <span className="text-gradient-gold">That Actually Work</span>
            </h1>
            <p className="mt-6 text-white/50 leading-relaxed max-w-2xl md:text-lg">
              Streicher Digital is a boutique web design agency helping local businesses compete
              online. We combine sharp design with technical precision to deliver websites that
              look exceptional and perform.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-[#040404] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-2 lg:items-center">
          <RevealOnScroll>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Our Story</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Built on a simple belief
            </h2>
            <div className="mt-5 space-y-4 text-white/50 text-sm leading-relaxed">
              <p>
                Local businesses deserve the same caliber of web presence as the biggest companies
                in their industry — without needing a six-figure budget or a full in-house team.
              </p>
              <p>
                We started Streicher Digital to bridge that gap. We work exclusively with local
                and small businesses who are serious about growth and want a digital presence that
                reflects the quality of their work.
              </p>
              <p>
                Every website we deliver is custom, clean, and built to last.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={150}>
            <div className="relative rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-10">
              <div className="grid grid-cols-2 gap-8">
                {[["100+", "Websites Delivered"], ["5★", "Average Rating"], ["48hr", "First Draft"], ["3+", "Years Experience"]].map(([v, l]) => (
                  <div key={l}>
                    <p className="text-3xl font-bold text-[#C9A84C]">{v}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-widest text-white/30">{l}</p>
                  </div>
                ))}
              </div>
              <div className="absolute -top-px -left-px h-5 w-5 border-t border-l border-[#C9A84C]" />
              <div className="absolute -bottom-px -right-px h-5 w-5 border-b border-r border-[#C9A84C]" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Values */}
      <section className="bg-black py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll className="mb-14 text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">What We Stand For</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Our Core Values</h2>
          </RevealOnScroll>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 80}>
                <div className="group relative rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-7 transition-all duration-300 hover:border-[rgba(201,168,76,0.3)] hover:-translate-y-1 overflow-hidden">
                  <div className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[rgba(201,168,76,0.2)] transition-colors group-hover:border-[#C9A84C]" />
                  <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C] transition-all group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.08)]">
                    <v.icon size={16} />
                  </div>
                  <h3 className="mb-2 text-sm font-semibold text-white">{v.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{v.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-[#030303] py-24 px-6 md:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Ready to work with us?
          </h2>
          <p className="mt-4 text-white/45 text-sm leading-relaxed">
            Let&apos;s talk about your goals and build something great together.
          </p>
          <Link
            href="/contact"
            className="group relative overflow-hidden mt-8 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-8 py-3.5 text-sm font-semibold text-black tracking-wide transition-all duration-300 hover:shadow-[0_0_32px_rgba(201,168,76,0.35)]"
          >
            <span className="absolute inset-0 bg-[#E8D5A3] -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative flex items-center gap-2">
              Start a Conversation <ArrowRight size={14} />
            </span>
          </Link>
        </RevealOnScroll>
      </section>
    </>
  );
}
