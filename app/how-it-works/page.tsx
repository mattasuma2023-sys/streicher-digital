import Link from "next/link";
import { ArrowRight, MessageSquare, PenTool, CheckSquare, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Discovery & Strategy",
    description:
      "We start by listening. In our initial consultation, we take the time to understand your business, your goals, your target audience, and what success looks like for your website. No assumptions — just a focused conversation that shapes everything that follows.",
    details: [
      "In-depth business and goals consultation",
      "Audience and competitor analysis",
      "Site structure and content planning",
      "Timeline and scope alignment",
    ],
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design & Development",
    description:
      "With a clear strategy in place, we move into design and build. You'll see your brand come to life in a custom layout crafted for clarity, conversion, and visual impact. Once approved, we develop the full site — clean code, fast performance, mobile-first.",
    details: [
      "Custom design mockups for your review",
      "Brand-aligned color, typography, and imagery",
      "Full front-end and back-end development",
      "Mobile and cross-browser testing throughout",
    ],
  },
  {
    number: "03",
    icon: CheckSquare,
    title: "Review & Refinement",
    description:
      "Before anything goes live, you review the complete website. We encourage honest feedback and provide a structured revision process to ensure every detail meets your expectations. Your satisfaction is not a formality — it is our standard.",
    details: [
      "Full site walkthrough with your team",
      "Structured revision rounds",
      "Performance and accessibility audit",
      "Final approval before launch",
    ],
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Ongoing Support",
    description:
      "When you're ready, we handle the launch — domain configuration, hosting setup, and final checks. After go-live, we remain available for support, updates, and any adjustments your business requires as it grows.",
    details: [
      "Domain and hosting configuration",
      "Search engine submission",
      "Post-launch monitoring",
      "Ongoing maintenance available",
    ],
  },
];

export default function HowItWorksPage() {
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
          <span className="text-xs uppercase tracking-widest text-[#C9A84C]">The Process</span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">How It Works</h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/50 text-sm leading-relaxed">
            A clear, transparent process from first conversation to final launch — so you always know
            where your project stands and what comes next.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-[#050505] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="relative space-y-6">
            {/* Vertical line */}
            <div
              aria-hidden
              className="absolute left-[27px] top-14 bottom-14 w-px bg-gradient-to-b from-[#C9A84C] via-[rgba(201,168,76,0.2)] to-transparent hidden md:block"
            />

            {steps.map((step, index) => (
              <div key={step.number} className="flex gap-8 md:gap-10">
                {/* Step indicator */}
                <div className="hidden md:flex flex-col items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-[#C9A84C] bg-black text-[#C9A84C] z-10">
                    <step.icon size={20} />
                  </div>
                </div>

                {/* Content card */}
                <div className="flex-1 rounded-sm border border-[rgba(201,168,76,0.12)] bg-[#080808] p-8 transition-all duration-300 hover:border-[rgba(201,168,76,0.28)]">
                  <div className="flex items-start gap-4 mb-5">
                    {/* Mobile icon */}
                    <div className="md:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C9A84C] text-[#C9A84C]">
                      <step.icon size={17} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#C9A84C] opacity-60">
                        Step {step.number}
                      </span>
                      <h2 className="text-xl font-bold tracking-tight text-white mt-0.5">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-white/50 leading-relaxed mb-6">
                    {step.description}
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {step.details.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-white/40">
                        <span className="h-px w-3 bg-[#C9A84C] shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style reassurances */}
      <section className="border-t border-[rgba(201,168,76,0.08)] bg-black py-20 px-6 md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C]">Good to Know</span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">
              What to Expect
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                q: "How long does a project take?",
                a: "Most websites are completed within 2–4 weeks from the start of the design phase. Timelines vary based on scope and how quickly feedback is provided.",
              },
              {
                q: "Do I need to provide content?",
                a: "We'll guide you on what's needed and help you structure it effectively. Many clients work with us to shape their messaging for the web.",
              },
              {
                q: "What happens after launch?",
                a: "We offer ongoing maintenance plans and are always available for updates, additions, or questions as your business evolves.",
              },
              {
                q: "Will I be able to update the site myself?",
                a: "Yes. We build sites with content management in mind and provide guidance so you can make basic updates independently.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-sm border border-[rgba(201,168,76,0.1)] bg-[#080808] p-7"
              >
                <h3 className="text-sm font-semibold text-white mb-3">{item.q}</h3>
                <p className="text-xs text-white/45 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[rgba(201,168,76,0.1)] bg-[#050505] py-20 px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Ready to begin?
          </h2>
          <p className="mt-4 text-sm text-white/50 leading-relaxed">
            The first step is a conversation. Tell us about your business and let&apos;s explore
            how we can build something exceptional together.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-7 py-3.5 text-sm font-semibold text-black tracking-wide hover:bg-[#E8D5A3] transition-all duration-200"
          >
            Start the Conversation <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
