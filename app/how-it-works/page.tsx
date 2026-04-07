"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Paintbrush, Code2, Rocket, HeadphonesIcon } from "lucide-react";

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

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Discovery Call",
    subtitle: "Day 1",
    description: "We start with a free consultation to understand your business, goals, target audience, and what success looks like for you. No commitment required.",
    details: ["Business & goals overview", "Competitor analysis", "Technical requirements", "Timeline & budget discussion"],
  },
  {
    icon: Paintbrush,
    number: "02",
    title: "Design & Strategy",
    subtitle: "Days 2–5",
    description: "We create a custom design concept tailored to your brand. You'll see a detailed mockup before a single line of code is written.",
    details: ["Brand alignment & color palette", "Wireframes & layout planning", "Content strategy", "Design approval round"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Development",
    subtitle: "Days 6–14",
    description: "We build your site with clean, performance-focused code. First draft delivered within 48 hours of design approval, with full responsiveness built in.",
    details: ["Next.js development", "Mobile-first implementation", "CMS & form setup", "SEO foundation"],
  },
  {
    icon: Rocket,
    number: "04",
    title: "Review & Launch",
    subtitle: "Days 15–18",
    description: "You review the live staging site, we refine based on your feedback, then launch. Your site goes live on your domain with zero downtime.",
    details: ["Staging environment review", "Revision rounds included", "Domain & DNS setup", "Go-live checklist"],
  },
  {
    icon: HeadphonesIcon,
    number: "05",
    title: "Ongoing Support",
    subtitle: "Post-launch",
    description: "We don't disappear after launch. We offer ongoing maintenance, updates, and support so your site continues to perform long-term.",
    details: ["Monthly maintenance", "Content updates", "Performance monitoring", "Priority email support"],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-black pt-36 pb-24 px-6 md:px-8 overflow-hidden">
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
        <div aria-hidden className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[rgba(201,168,76,0.04)] blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">How It Works</span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl leading-[1.1]">
              Simple Process.<br />
              <span className="text-gradient-gold">Exceptional Results.</span>
            </h1>
            <p className="mt-6 text-white/50 leading-relaxed max-w-2xl md:text-lg">
              From first conversation to launch, our streamlined process keeps you informed,
              in control, and confident at every step.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-[#030303] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-0 bottom-0 w-px bg-[rgba(201,168,76,0.08)] hidden md:block" />

            <div className="space-y-12">
              {steps.map((step, i) => (
                <RevealOnScroll key={step.number} delay={i * 80}>
                  <div className="flex gap-8 md:gap-12 group">
                    {/* Icon + line connector */}
                    <div className="flex flex-col items-center shrink-0">
                      <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.25)] bg-[#060606] text-[#C9A84C] transition-all duration-300 group-hover:border-[#C9A84C] group-hover:bg-[rgba(201,168,76,0.1)]">
                        <step.icon size={16} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-4">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-[10px] font-bold text-[#C9A84C] tracking-[0.2em]">{step.number}</span>
                        <span className="text-[10px] uppercase tracking-widest text-white/25">{step.subtitle}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-sm text-white/50 leading-relaxed mb-5 max-w-xl">{step.description}</p>
                      <ul className="grid grid-cols-2 gap-2">
                        {step.details.map((d) => (
                          <li key={d} className="flex items-center gap-2 text-[11px] text-white/35">
                            <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ-style callout */}
      <section className="bg-black border-t border-[rgba(201,168,76,0.06)] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <RevealOnScroll className="mb-14 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Common Questions</h2>
          </RevealOnScroll>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              { q: "How long does a website take?", a: "Most projects are completed within 2–3 weeks from first draft to launch, depending on complexity and feedback cycles." },
              { q: "Do I need to provide content?", a: "We'll guide you on what content we need. If you need copywriting support, we can assist with that too." },
              { q: "What if I need changes after launch?", a: "We include revision rounds during development and offer ongoing support packages post-launch." },
              { q: "Will my site work on mobile?", a: "Absolutely. Every site we build is mobile-first and tested across all major devices and browsers." },
              { q: "Do you offer hosting?", a: "We deploy on Vercel — a world-class hosting platform that's fast, reliable, and included in your project." },
              { q: "What's your payment structure?", a: "We typically work on a 50% upfront, 50% on delivery model. Contact us to discuss your project." },
            ].map((faq, i) => (
              <RevealOnScroll key={faq.q} delay={i * 60}>
                <div className="rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-6 hover:border-[rgba(201,168,76,0.25)] transition-colors">
                  <h4 className="text-sm font-semibold text-white mb-2">{faq.q}</h4>
                  <p className="text-xs text-white/40 leading-relaxed">{faq.a}</p>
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
            Ready to get started?
          </h2>
          <p className="mt-4 text-white/45 text-sm leading-relaxed">
            Book a free discovery call and let&apos;s talk about your project.
          </p>
          <Link
            href="/contact"
            className="group relative overflow-hidden mt-8 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-8 py-3.5 text-sm font-semibold text-black tracking-wide transition-all duration-300 hover:shadow-[0_0_32px_rgba(201,168,76,0.35)]"
          >
            <span className="absolute inset-0 bg-[#E8D5A3] -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
            <span className="relative flex items-center gap-2">
              Book a Free Call <ArrowRight size={14} />
            </span>
          </Link>
        </RevealOnScroll>
      </section>
    </>
  );
}
