import Link from "next/link";
import { ArrowRight, Target, Eye, Shield } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Every decision we make — from layout to copy — is guided by one objective: delivering a website that performs for your business.",
  },
  {
    icon: Eye,
    title: "Design with Purpose",
    description:
      "We believe great design is more than aesthetics. It is a strategic tool that builds trust, communicates value, and drives action.",
  },
  {
    icon: Shield,
    title: "Built to Last",
    description:
      "We build on solid, modern foundations. Your website will be fast, secure, and maintainable — now and as your business scales.",
  },
];

export default function AboutPage() {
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
          <span className="text-xs uppercase tracking-widest text-[#C9A84C]">About Us</span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Who We Are
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/50 text-sm leading-relaxed">
            Streicher Digital is a boutique web design agency focused exclusively on helping
            local businesses build a credible, compelling online presence.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#050505] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C9A84C]">Our Story</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl leading-tight">
                Local Roots. Professional Standards.
              </h2>
              <div className="mt-6 space-y-5 text-sm text-white/55 leading-relaxed">
                <p>
                  Streicher Digital was founded with a clear mission: to close the gap between local
                  businesses and the professional web presence they deserve. We saw too many talented
                  business owners operating without a website, or with one that no longer represented
                  the quality of their work.
                </p>
                <p>
                  We built this agency to change that. Our focus has always been on businesses within
                  their communities — the contractors, restaurateurs, service providers, and tradespeople
                  who are the backbone of local economies but are often underserved by the digital world.
                </p>
                <p>
                  Every website we build is a direct investment in a business owner&apos;s future. We take
                  that responsibility seriously, and we deliver accordingly.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-10 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-6 py-3 text-sm font-semibold text-black tracking-wide hover:bg-[#E8D5A3] transition-all duration-200"
              >
                Work With Us <ArrowRight size={14} />
              </Link>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="rounded-sm border border-[rgba(201,168,76,0.12)] bg-[#080808] p-10">
                <div className="space-y-6">
                  {[
                    { label: "Founded", value: "Streicher Digital" },
                    { label: "Focus", value: "Local Business Websites" },
                    { label: "Approach", value: "Custom. Clean. Purposeful." },
                    { label: "Contact", value: "info@streicherdigital.com" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="border-b border-[rgba(201,168,76,0.08)] pb-5 last:border-0 last:pb-0"
                    >
                      <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm text-white/80">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -top-px -left-px h-6 w-6 border-t border-l border-[#C9A84C]" />
              <div className="absolute -bottom-px -right-px h-6 w-6 border-b border-r border-[#C9A84C]" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-[rgba(201,168,76,0.08)] bg-black py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C]">Our Values</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              How We Operate
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-sm border border-[rgba(201,168,76,0.12)] bg-[#080808] p-8 transition-all duration-300 hover:border-[rgba(201,168,76,0.3)]"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C]">
                  <v.icon size={18} />
                </div>
                <h3 className="mb-3 text-sm font-semibold tracking-wide text-white">{v.title}</h3>
                <p className="text-xs leading-relaxed text-white/45">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[rgba(201,168,76,0.1)] bg-[#050505] py-20 px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-sm text-white/50 leading-relaxed">
            We&apos;d love to learn about your business and discuss how we can help you grow online.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-7 py-3.5 text-sm font-semibold text-black tracking-wide hover:bg-[#E8D5A3] transition-all duration-200"
          >
            Get in Touch <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
