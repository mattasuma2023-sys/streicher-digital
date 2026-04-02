"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Search, Zap, Star, TrendingUp } from "lucide-react";

const pillars = [92, 84, 78, 70, 62, 54, 46, 34, 18, 34, 46, 54, 62, 70, 78, 84, 92];

const stats = [
  { value: "100+", label: "Websites Delivered" },
  { value: "5★", label: "Client Rating" },
  { value: "48hr", label: "First Draft Turnaround" },
  { value: "100%", label: "Satisfaction Guarantee" },
];

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description:
      "Custom-built websites that reflect your brand and convert visitors into customers.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description:
      "Every site we build looks flawless on any screen — phone, tablet, or desktop.",
  },
  {
    icon: Search,
    title: "SEO Foundation",
    description:
      "Built-in search engine optimization so your business gets found by the right people.",
  },
  {
    icon: Zap,
    title: "Fast & Reliable",
    description:
      "Performance-optimized websites that load quickly and keep your visitors engaged.",
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative isolate h-screen min-h-[680px] overflow-hidden bg-black text-white">
        {/* Background gradients — gold/amber tones */}
        <div
          aria-hidden
          className="absolute inset-0 -z-30"
          style={{
            backgroundImage: [
              "radial-gradient(80% 55% at 50% 52%, rgba(201,168,76,0.18) 0%, rgba(180,140,40,0.20) 20%, rgba(60,45,10,0.18) 45%, rgba(10,10,10,0.85) 72%, rgba(0,0,0,1) 88%)",
              "radial-gradient(85% 60% at 14% 0%, rgba(232,213,163,0.28) 0%, rgba(201,168,76,0.22) 28%, rgba(30,20,5,0.0) 64%)",
              "radial-gradient(70% 50% at 86% 22%, rgba(154,122,46,0.18) 0%, rgba(10,10,10,0.0) 55%)",
              "linear-gradient(to bottom, rgba(0,0,0,0.30), rgba(0,0,0,0) 40%)",
            ].join(","),
            backgroundColor: "#000",
          }}
        />

        {/* Corner vignette */}
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-[radial-gradient(140%_120%_at_50%_0%,transparent_60%,rgba(0,0,0,0.9))]"
        />

        {/* Grid overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 mix-blend-screen opacity-20"
          style={{
            backgroundImage: [
              "repeating-linear-gradient(90deg, rgba(201,168,76,0.12) 0 1px, transparent 1px 96px)",
              "repeating-linear-gradient(90deg, rgba(201,168,76,0.05) 0 1px, transparent 1px 24px)",
              "repeating-radial-gradient(80% 55% at 50% 52%, rgba(201,168,76,0.06) 0 1px, transparent 1px 120px)",
            ].join(","),
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 mx-auto grid w-full max-w-5xl place-items-center px-6 pt-40 pb-16 md:pt-48 md:pb-24">
          <div className="mx-auto text-center">
            {/* Badge */}
            <span
              className={`inline-flex items-center gap-2 rounded-sm bg-white/5 px-3 py-1 text-[11px] uppercase tracking-widest text-[#C9A84C] ring-1 ring-[rgba(201,168,76,0.25)] backdrop-blur transition-opacity duration-700 ${
                mounted ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
              Web Design Agency
            </span>

            {/* Headline */}
            <h1
              style={{ animationDelay: "150ms" }}
              className={`mt-7 text-4xl font-bold tracking-tight leading-tight md:text-6xl lg:text-7xl ${
                mounted ? "animate-fadeInUp" : "opacity-0"
              }`}
            >
              Your Business Deserves
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #E8D5A3 50%, #C9A84C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                A Powerful Presence
              </span>
            </h1>

            {/* Subheadline */}
            <p
              style={{ animationDelay: "280ms" }}
              className={`mx-auto mt-6 max-w-2xl text-balance text-white/60 md:text-lg leading-relaxed ${
                mounted ? "animate-fadeInUp" : "opacity-0"
              }`}
            >
              We build professional, high-converting websites for local businesses that are
              ready to grow. Clean design. Measurable results. Zero compromise.
            </p>

            {/* CTAs */}
            <div
              style={{ animationDelay: "400ms" }}
              className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row ${
                mounted ? "animate-fadeInUp" : "opacity-0"
              }`}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-7 py-3.5 text-sm font-semibold text-black tracking-wide shadow-lg transition-all duration-200 hover:bg-[#E8D5A3] hover:shadow-[0_0_24px_rgba(201,168,76,0.4)]"
              >
                Start Your Project <ArrowRight size={15} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-sm border border-[rgba(201,168,76,0.3)] px-7 py-3.5 text-sm font-semibold text-white/80 tracking-wide backdrop-blur transition-all duration-200 hover:border-[#C9A84C] hover:text-[#C9A84C]"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>

        {/* Gold glow orb */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[132px] left-1/2 z-0 h-32 w-24 -translate-x-1/2 rounded-md"
          style={{
            background: "linear-gradient(to bottom, rgba(201,168,76,0.6), rgba(232,213,163,0.25), transparent)",
            animation: "subtlePulse 7s ease-in-out infinite",
          }}
        />

        {/* Stepped pillar silhouette */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[50vh]">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex h-full items-end gap-px px-[2px]">
            {pillars.map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-black"
                style={{
                  height: mounted ? `${h}%` : "0%",
                  transition: "height 1.2s cubic-bezier(0.22,1,0.36,1)",
                  transitionDelay: `${Math.abs(i - Math.floor(pillars.length / 2)) * 65}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="border-y border-[rgba(201,168,76,0.1)] bg-[#060606]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold tracking-tight text-[#C9A84C] md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-white/40">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="bg-black py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C]">
              What We Do
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Everything Your Business Needs Online
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/50 text-sm leading-relaxed">
              From design to launch, we handle every detail so you can focus on running your business.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-sm border border-[rgba(201,168,76,0.12)] bg-[#080808] p-7 transition-all duration-300 hover:border-[rgba(201,168,76,0.35)] hover:bg-[#0D0D0D]"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C] transition-colors group-hover:border-[#C9A84C]">
                  <s.icon size={18} />
                </div>
                <h3 className="mb-2 text-sm font-semibold tracking-wide text-white">
                  {s.title}
                </h3>
                <p className="text-xs leading-relaxed text-white/45">{s.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm text-[#C9A84C] tracking-wide hover:text-[#E8D5A3] transition-colors"
            >
              View All Services <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY STREICHER DIGITAL ── */}
      <section className="border-t border-[rgba(201,168,76,0.08)] bg-[#050505] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C9A84C]">
                Why Choose Us
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl leading-tight">
                Built for Local.<br />Designed to Compete.
              </h2>
              <p className="mt-5 text-white/50 text-sm leading-relaxed max-w-lg">
                We specialize in helping local businesses establish a credible, professional online
                presence — without the complexity or cost of large agency retainers. Every website we
                deliver is built to perform.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  { icon: Star, text: "Tailored to your industry and audience" },
                  { icon: TrendingUp, text: "Designed to generate leads and build trust" },
                  { icon: Zap, text: "Fast delivery without sacrificing quality" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.3)] text-[#C9A84C]">
                      <item.icon size={11} />
                    </span>
                    <span className="text-sm text-white/60">{item.text}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="mt-10 inline-flex items-center gap-2 rounded-sm border border-[rgba(201,168,76,0.3)] px-6 py-3 text-sm font-medium text-[#C9A84C] tracking-wide hover:bg-[#C9A84C] hover:text-black transition-all duration-200"
              >
                About Streicher Digital <ArrowRight size={14} />
              </Link>
            </div>

            {/* Process visual panel */}
            <div className="relative hidden lg:block">
              <div className="rounded-sm border border-[rgba(201,168,76,0.12)] bg-[#080808] p-8">
                <div className="space-y-4">
                  {["Discovery & Strategy", "Design & Development", "Review & Refinement", "Launch & Support"].map(
                    (step, i) => (
                      <div
                        key={step}
                        className="flex items-center gap-4 rounded-sm border border-[rgba(201,168,76,0.08)] bg-black/50 px-5 py-4"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[rgba(201,168,76,0.1)] text-xs font-bold text-[#C9A84C]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm text-white/70">{step}</span>
                      </div>
                    )
                  )}
                </div>
                <div className="mt-6 border-t border-[rgba(201,168,76,0.08)] pt-6">
                  <Link
                    href="/how-it-works"
                    className="text-xs text-[#C9A84C] tracking-widest uppercase hover:text-[#E8D5A3] transition-colors"
                  >
                    See how it works →
                  </Link>
                </div>
              </div>
              <div className="absolute -top-px -left-px h-6 w-6 border-t border-l border-[#C9A84C]" />
              <div className="absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#C9A84C]" />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-black border-t border-[rgba(201,168,76,0.1)] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Ready to elevate your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #E8D5A3 50%, #C9A84C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              online presence?
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm text-white/50 leading-relaxed">
            Let&apos;s build something that works as hard as you do. Reach out today and
            let&apos;s discuss your project.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-8 py-4 text-sm font-semibold text-black tracking-wide shadow-lg transition-all duration-200 hover:bg-[#E8D5A3] hover:shadow-[0_0_32px_rgba(201,168,76,0.35)]"
          >
            Start a Conversation <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
