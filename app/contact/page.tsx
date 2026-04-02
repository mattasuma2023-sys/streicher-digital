"use client";

import { useState } from "react";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", business: "", message: "" });
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setState("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setState("success");
      setForm({ name: "", email: "", business: "", message: "" });
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Failed to send. Please try again.");
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="relative border-b border-[rgba(201,168,76,0.1)] bg-black pt-36 pb-20 px-6 md:px-8 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60% 50% at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="text-xs uppercase tracking-widest text-[#C9A84C]">Get In Touch</span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Let&apos;s Talk
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-white/50 text-sm leading-relaxed">
            Ready to invest in your online presence? Fill out the form below and we&apos;ll
            be in touch within one business day.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-[#050505] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-14 lg:grid-cols-5">
            {/* Info column */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-white mb-4">
                  Contact Information
                </h2>
                <div className="flex items-center gap-3 text-sm text-white/50">
                  <Mail size={15} className="text-[#C9A84C] shrink-0" />
                  <a
                    href="mailto:info@streicherdigital.com"
                    className="hover:text-[#C9A84C] transition-colors"
                  >
                    info@streicherdigital.com
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "Response Time",
                    body: "We respond to all inquiries within one business day.",
                  },
                  {
                    title: "No Obligation",
                    body: "Your initial inquiry is completely free. We'll assess your needs and outline a path forward — no pressure.",
                  },
                  {
                    title: "Confidentiality",
                    body: "Any information you share with us is kept strictly confidential.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#080808] px-5 py-4"
                  >
                    <p className="text-xs font-semibold text-white mb-1">{item.title}</p>
                    <p className="text-xs text-white/40 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-3">
              <div className="relative rounded-sm border border-[rgba(201,168,76,0.15)] bg-[#080808] p-8 md:p-10">
                <div className="absolute -top-px -left-px h-6 w-6 border-t border-l border-[#C9A84C]" />
                <div className="absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#C9A84C]" />

                {state === "success" ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <CheckCircle size={44} className="text-[#C9A84C] mb-5" />
                    <h3 className="text-xl font-bold text-white mb-2">Message Received</h3>
                    <p className="text-sm text-white/50 max-w-sm leading-relaxed">
                      Thank you for reaching out. We&apos;ll review your enquiry and respond
                      within one business day.
                    </p>
                    <button
                      onClick={() => setState("idle")}
                      className="mt-8 text-xs text-[#C9A84C] tracking-widest uppercase hover:text-[#E8D5A3] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                          Full Name <span className="text-[#C9A84C]">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full rounded-sm border border-[rgba(201,168,76,0.15)] bg-black/60 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-[#C9A84C] focus:ring-0"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                          Email Address <span className="text-[#C9A84C]">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className="w-full rounded-sm border border-[rgba(201,168,76,0.15)] bg-black/60 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-[#C9A84C] focus:ring-0"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        name="business"
                        value={form.business}
                        onChange={handleChange}
                        placeholder="Your Business Name"
                        className="w-full rounded-sm border border-[rgba(201,168,76,0.15)] bg-black/60 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-[#C9A84C] focus:ring-0"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">
                        Message <span className="text-[#C9A84C]">*</span>
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project, your goals, and any questions you have..."
                        className="w-full rounded-sm border border-[rgba(201,168,76,0.15)] bg-black/60 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-[#C9A84C] focus:ring-0 resize-none"
                      />
                    </div>

                    {state === "error" && (
                      <p className="text-xs text-red-400 border border-red-900/40 bg-red-950/20 rounded-sm px-4 py-3">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C9A84C] px-7 py-4 text-sm font-semibold text-black tracking-wide shadow-lg transition-all duration-200 hover:bg-[#E8D5A3] hover:shadow-[0_0_24px_rgba(201,168,76,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {state === "sending" ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
