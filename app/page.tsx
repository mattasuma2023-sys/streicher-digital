"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Search, Zap, Star, TrendingUp, Shield, ChevronRight } from "lucide-react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { SpotlightCursor } from "@/components/ui/spotlight-cursor";

const pillars = [88, 80, 72, 64, 56, 48, 38, 24, 38, 48, 56, 64, 72, 80, 88];

const stats = [
  { value: 100, suffix: "+", label: "Websites Delivered" },
  { value: 5,   suffix: "★", label: "Client Rating" },
  { value: 48,  suffix: "hr", label: "First Draft Turnaround" },
  { value: 100, suffix: "%", label: "Satisfaction Guarantee" },
];

const services = [
  { icon: Globe,      title: "Website Design & Development", description: "Custom-built websites that reflect your brand and convert visitors into customers." },
  { icon: Smartphone, title: "Mobile-First Design",           description: "Every site we build looks flawless on any screen — phone, tablet, or desktop." },
  { icon: Search,     title: "SEO Foundation",                description: "Built-in search engine optimization so your business gets found by the right people." },
  { icon: Zap,        title: "Fast & Reliable",               description: "Performance-optimized websites that load quickly and keep your visitors engaged." },
];

const testimonials = [
  { name: "James H.", role: "Owner, Hartley Plumbing",   quote: "Streicher Digital transformed our online presence. Leads came in within the first week of launch." },
  { name: "Sarah M.", role: "Director, Peak Real Estate", quote: "The design is stunning and the site performs perfectly on mobile. Exactly what we needed." },
  { name: "Tom B.",   role: "CEO, Bravo Auto Group",      quote: "Fast, professional, and they genuinely care about results. Couldn't ask for more." },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(current));
          }, 1400 / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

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
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.75s ease, transform 0.75s cubic-bezier(0.22,1,0.36,1)`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative isolate h-screen min-h-[700px] overflow-hidden bg-black/[0.96] text-white">
        <Spotlight className="-top-40 left-0 md:left-40 md:-top-20" fill="#C9A84C" />

        {/* Ambient glows */}
        <div aria-hidden className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-[rgba(201,168,76,0.05)] blur-[120px]" />
          <div className="absolute bottom-1/2 left-1/4 h-64 w-64 rounded-full bg-[rgba(201,168,76,0.04)] blur-[80px]" />
        </div>

        {/* Fine grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
          style={{
            backgroundImage: [
              "repeating-linear-gradient(90deg, rgba(201,168,76,0.5) 0 1px, transparent 1px 80px)",
              "repeating-linear-gradient(0deg,  rgba(201,168,76,0.5) 0 1px, transparent 1px 80px)",
            ].join(","),
          }}
        />

        {/* Split layout */}
        <div className="relative z-10 mx-auto grid max-w-7xl h-full grid-cols-1 lg:grid-cols-2 items-center px-6 md:px-8 pt-20">
          {/* Left — copy */}
          <div className="flex flex-col justify-center">
            <span
              className={`inline-flex items-center gap-2 w-fit rounded-sm bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-[rgba(201,168,76,0.2)] backdrop-blur transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
              Web Design Agency
            </span>

            <h1
              className={`mt-6 text-4xl font-bold tracking-tight leading-[1.1] md:text-5xl lg:text-6xl transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              Your Business Deserves
              <br />
              <span className="text-gradient-gold">A Powerful Presence</span>
            </h1>

            <p
              className={`mt-5 max-w-lg text-white/55 leading-relaxed md:text-base transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              We build professional, high-converting websites for local businesses ready to grow.
              Clean design. Measurable results. Zero compromise.
            </p>

            <div
              className={`mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <Link
                href="/contact"
                className="group relative overflow-hidden inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-7 py-3.5 text-sm font-semibold text-black tracking-wide shadow-lg transition-all duration-300 hover:shadow-[0_0_32px_rgba(201,168,76,0.4)]"
              >
                <span className="absolute inset-0 bg-[#E8D5A3] -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
                <span className="relative flex items-center gap-2">
                  Start Your Project <ArrowRight size={14} />
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-sm border border-[rgba(201,168,76,0.25)] px-7 py-3.5 text-sm font-medium text-white/70 tracking-wide transition-all duration-200 hover:border-[#C9A84C] hover:text-[#C9A84C]"
              >
                Our Services <ChevronRight size={14} />
              </Link>
            </div>

            {/* Mini stats */}
            <div
              className={`mt-10 flex items-center gap-8 transition-all duration-700 ${
                mounted ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              {[["100+", "Sites Built"], ["48hr", "First Draft"], ["5★", "Rating"]].map(([v, l]) => (
                <div key={l} className="flex flex-col">
                  <span className="text-xl font-bold text-[#C9A84C]">{v}</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/30">{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Spline 3D */}
          <div
            className={`relative hidden lg:flex items-center justify-center h-full transition-all duration-1000 ${
              mounted ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="w-full h-[620px] relative">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, black 100%)" }}
              />
            </div>
          </div>
        </div>

        {/* Pillar silhouette */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[28vh]">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex h-full items-end gap-px px-[2px]">
            {pillars.map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-black"
                style={{
                  height: mounted ? `${h}%` : "0%",
                  transition: "height 1.4s cubic-bezier(0.22,1,0.36,1)",
                  transitionDelay: `${Math.abs(i - Math.floor(pillars.length / 2)) * 70}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="relative border-y border-[rgba(201,168,76,0.07)] bg-[#040404] overflow-hidden">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s, i) => (
              <RevealOnScroll key={s.label} delay={i * 80}>
                <div className="text-center">
                  <p className="text-3xl font-bold tracking-tight text-[#C9A84C] md:text-4xl">
                    <AnimatedCounter target={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-white/35">{s.label}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
      </section>

      {/* ── SERVICES ── */}
      <section className="bg-black py-28 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll className="mb-16 text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">What We Do</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Everything Your Business Needs Online
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/45 text-sm leading-relaxed">
              From design to launch, we handle every detail so you can focus on running your business.
            </p>
          </RevealOnScroll>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <RevealOnScroll key={s.title} delay={i * 80}>
                <div className="group relative rounded-sm bg-[#060606] p-7 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <div className="absolute inset-0 rounded-sm border border-[rgba(201,168,76,0.1)] transition-all duration-300 group-hover:border-[rgba(201,168,76,0.35)]" />
                  <SpotlightCursor size={180} />
                  <div className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[rgba(201,168,76,0.2)] transition-colors group-hover:border-[#C9A84C]" />
                  <div className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[rgba(201,168,76,0.2)] transition-colors group-hover:border-[#C9A84C]" />

                  <div className="relative z-10">
                    <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C] transition-all duration-300 group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.08)]">
                      <s.icon size={17} />
                    </div>
                    <h3 className="mb-2.5 text-sm font-semibold tracking-wide text-white">{s.title}</h3>
                    <p className="text-xs leading-relaxed text-white/40">{s.description}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll className="mt-12 text-center">
            <Link href="/services" className="inline-flex items-center gap-2 text-sm text-[#C9A84C] tracking-wide hover:text-[#E8D5A3] transition-colors">
              View All Services <ArrowRight size={13} />
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-[#030303] py-28 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <RevealOnScroll>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Why Choose Us</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl leading-tight">
                Built for Local.<br />Designed to Compete.
              </h2>
              <p className="mt-5 text-white/45 text-sm leading-relaxed max-w-lg">
                We specialize in helping local businesses establish a credible, professional online
                presence — without the complexity or cost of large agency retainers. Every website
                we deliver is built to perform.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  { icon: Star,       text: "Tailored to your industry and audience" },
                  { icon: TrendingUp, text: "Designed to generate leads and build trust" },
                  { icon: Zap,        text: "Fast delivery without sacrificing quality" },
                  { icon: Shield,     text: "Ongoing support after launch, always" },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3 group">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.25)] text-[#C9A84C] transition-all duration-200 group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.1)]">
                      <item.icon size={11} />
                    </span>
                    <span className="text-sm text-white/55 group-hover:text-white/80 transition-colors">{item.text}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-10 inline-flex items-center gap-2 group text-sm text-[#C9A84C] hover:text-[#E8D5A3] transition-colors"
              >
                About Streicher Digital
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <div className="relative">
                <div className="rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-8">
                  <p className="mb-6 text-[10px] uppercase tracking-[0.2em] text-white/25">Our Process</p>
                  <div className="space-y-3">
                    {["Discovery & Strategy", "Design & Development", "Review & Refinement", "Launch & Support"].map(
                      (step, i) => (
                        <div
                          key={step}
                          className="group flex items-center gap-4 rounded-sm border border-[rgba(201,168,76,0.06)] bg-black/40 px-5 py-4 transition-all duration-200 hover:border-[rgba(201,168,76,0.2)] hover:bg-black/60"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[rgba(201,168,76,0.08)] text-[10px] font-bold text-[#C9A84C] transition-colors group-hover:bg-[rgba(201,168,76,0.15)]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">{step}</span>
                          <ChevronRight size={13} className="ml-auto text-[rgba(201,168,76,0.25)] transition-colors group-hover:text-[#C9A84C]" />
                        </div>
                      )
                    )}
                  </div>
                  <div className="mt-6 border-t border-[rgba(201,168,76,0.06)] pt-5">
                    <Link href="/how-it-works" className="text-[10px] text-[#C9A84C] tracking-[0.2em] uppercase hover:text-[#E8D5A3] transition-colors">
                      See how it works →
                    </Link>
                  </div>
                </div>
                <div className="absolute -top-px -left-px h-6 w-6 border-t border-l border-[#C9A84C]" />
                <div className="absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#C9A84C]" />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-black py-28 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll className="mb-16 text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Client Stories</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Trusted by Local Businesses
            </h2>
          </RevealOnScroll>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <RevealOnScroll key={t.name} delay={i * 100}>
                <div className="group relative rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-7 transition-all duration-300 hover:border-[rgba(201,168,76,0.3)] hover:-translate-y-1 overflow-hidden">
                  <SpotlightCursor size={200} />
                  <div className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[rgba(201,168,76,0.25)] transition-colors group-hover:border-[#C9A84C]" />
                  <div className="relative z-10">
                    <div className="mb-4 flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={11} className="fill-[#C9A84C] text-[#C9A84C]" />
                      ))}
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center text-[10px] font-bold text-[#C9A84C]">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{t.name}</p>
                        <p className="text-[10px] text-white/35">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative bg-[#030303] border-t border-[rgba(201,168,76,0.08)] py-28 px-6 md:px-8 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-64 -z-0 opacity-25"
          style={{ background: "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(201,168,76,0.2), transparent)" }}
        />
        <RevealOnScroll className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Let&apos;s Build Together</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl leading-tight">
            Ready to elevate your{" "}
            <span className="text-gradient-gold">online presence?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-white/45 leading-relaxed">
            Let&apos;s build something that works as hard as you do. Reach out today and
            let&apos;s discuss your project — no obligation, no fluff.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group relative overflow-hidden inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-9 py-4 text-sm font-semibold text-black tracking-wide shadow-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.35)]"
            >
              <span className="absolute inset-0 bg-[#E8D5A3] -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
              <span className="relative flex items-center gap-2">
                Start a Conversation <ArrowRight size={14} />
              </span>
            </Link>
            <Link href="/how-it-works" className="text-sm text-white/40 hover:text-white/70 transition-colors tracking-wide">
              See our process →
            </Link>
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
}
