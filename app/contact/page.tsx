"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight, Mail, Clock, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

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

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      business: (form.elements.namedItem("business") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setState("success");
      form.reset();
    } catch {
      setState("error");
      setErrorMsg("Something went wrong. Please try emailing us directly.");
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-black pt-36 pb-20 px-6 md:px-8 overflow-hidden">
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }} />
        <div aria-hidden className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[rgba(201,168,76,0.04)] blur-[120px] pointer-events-none" />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">Contact</span>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl leading-[1.1]">
              Let&apos;s Build<br />
              <span className="text-gradient-gold">Something Great</span>
            </h1>
            <p className="mt-6 text-white/50 leading-relaxed max-w-xl md:text-base">
              Tell us about your project. We&apos;ll get back to you within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="border-t border-[rgba(201,168,76,0.06)] bg-[#030303] py-20 px-6 md:px-8">
        <div className="mx-auto max-w-7xl grid gap-16 lg:grid-cols-[1fr_380px] lg:items-start">

          {/* Form */}
          <RevealOnScroll>
            <div className="relative rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-8 md:p-10">
              <div className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[#C9A84C]" />
              <div className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#C9A84C]" />

              {state === "success" ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-sm border border-[#C9A84C] text-[#C9A84C]">
                    <ArrowRight size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-sm text-white/50">We&apos;ll be in touch within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs uppercase tracking-widest text-white/40">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="John Smith"
                        className="bg-black/50 border-[rgba(201,168,76,0.15)] text-white placeholder:text-white/20 focus:border-[#C9A84C] focus:ring-[#C9A84C]/20 rounded-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-xs uppercase tracking-widest text-white/40">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="john@company.com"
                        className="bg-black/50 border-[rgba(201,168,76,0.15)] text-white placeholder:text-white/20 focus:border-[#C9A84C] focus:ring-[#C9A84C]/20 rounded-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-xs uppercase tracking-widest text-white/40">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="bg-black/50 border-[rgba(201,168,76,0.15)] text-white placeholder:text-white/20 focus:border-[#C9A84C] focus:ring-[#C9A84C]/20 rounded-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="business" className="text-xs uppercase tracking-widest text-white/40">Business Name</Label>
                      <Input
                        id="business"
                        name="business"
                        placeholder="Acme Co."
                        className="bg-black/50 border-[rgba(201,168,76,0.15)] text-white placeholder:text-white/20 focus:border-[#C9A84C] focus:ring-[#C9A84C]/20 rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-xs uppercase tracking-widest text-white/40">Tell Us About Your Project *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Describe your business, what you're looking for, and any specific requirements..."
                      className="bg-black/50 border-[rgba(201,168,76,0.15)] text-white placeholder:text-white/20 focus:border-[#C9A84C] focus:ring-[#C9A84C]/20 rounded-sm resize-none"
                    />
                  </div>

                  {state === "error" && (
                    <p className="text-xs text-red-400">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={state === "loading"}
                    className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#C9A84C] px-8 py-3.5 text-sm font-semibold text-black tracking-wide transition-all duration-300 hover:shadow-[0_0_32px_rgba(201,168,76,0.35)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span className="absolute inset-0 bg-[#E8D5A3] -translate-x-full transition-transform duration-300 group-hover:translate-x-0" />
                    <span className="relative flex items-center gap-2">
                      {state === "loading" ? (
                        <>
                          <div className="h-4 w-4 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>Send Message <ArrowRight size={14} /></>
                      )}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </RevealOnScroll>

          {/* Info panel */}
          <RevealOnScroll delay={150} className="space-y-6">
            <div className="rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-7">
              <h3 className="text-sm font-semibold text-white mb-5">Contact Information</h3>
              <div className="space-y-5">
                <a href="mailto:info@streicherdigital.com" className="flex items-start gap-3 group">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C] transition-all group-hover:border-[#C9A84C]">
                    <Mail size={14} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/25 mb-0.5">Email</p>
                    <p className="text-sm text-white/60 group-hover:text-[#C9A84C] transition-colors">info@streicherdigital.com</p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C]">
                    <Clock size={14} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/25 mb-0.5">Response Time</p>
                    <p className="text-sm text-white/60">Within 1 business day</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C]">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/25 mb-0.5">Service Area</p>
                    <p className="text-sm text-white/60">Nationwide &amp; Remote</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#060606] p-7">
              <h3 className="text-sm font-semibold text-white mb-3">What happens next?</h3>
              <ol className="space-y-3">
                {[
                  "We review your message within 24 hours",
                  "We schedule a free 30-min discovery call",
                  "We send a detailed proposal and quote",
                  "You decide — no pressure, no obligation",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-xs text-white/40">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[rgba(201,168,76,0.08)] text-[10px] font-bold text-[#C9A84C]">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
