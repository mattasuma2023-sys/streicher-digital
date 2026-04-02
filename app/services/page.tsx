import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Smartphone,
  Search,
  Zap,
  ShoppingCart,
  RefreshCw,
  BarChart2,
  Lock,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Custom Website Design",
    description:
      "We design websites from the ground up — tailored to your brand, your audience, and your goals. No templates, no shortcuts. Every element is deliberate.",
    includes: [
      "Brand-aligned visual design",
      "Custom page layouts",
      "Professional copywriting guidance",
      "Optimized images and media",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile-First Development",
    description:
      "More than half of all web traffic comes from mobile devices. We build every site with mobile as the primary experience, then scale up to desktop.",
    includes: [
      "Fully responsive across all screen sizes",
      "Touch-optimized navigation",
      "Fast load times on mobile networks",
      "Cross-browser compatibility",
    ],
  },
  {
    icon: Search,
    title: "SEO Foundation",
    description:
      "A beautiful website means nothing if no one can find it. We build every site with a solid search engine foundation from day one.",
    includes: [
      "Proper heading structure and meta tags",
      "Schema markup for local businesses",
      "Google Business Profile alignment",
      "Fast page speeds for better rankings",
    ],
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Site speed is a ranking factor and a user expectation. We optimize every website to load fast and stay fast.",
    includes: [
      "Image compression and lazy loading",
      "Core Web Vitals optimization",
      "CDN-ready architecture",
      "Minimal third-party dependencies",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description:
      "Ready to sell online? We build clean, conversion-focused online stores that make purchasing effortless for your customers.",
    includes: [
      "Product catalog and inventory management",
      "Secure checkout integration",
      "Payment gateway setup",
      "Order management workflows",
    ],
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    description:
      "Have an existing website that no longer reflects your brand? We modernize outdated sites while preserving your content and search rankings.",
    includes: [
      "Full design overhaul",
      "Content migration",
      "SEO preservation",
      "Performance improvements",
    ],
  },
  {
    icon: BarChart2,
    title: "Analytics & Reporting",
    description:
      "Understand how your website is performing. We set up the tools you need to make informed decisions about your online presence.",
    includes: [
      "Google Analytics 4 setup",
      "Goal and conversion tracking",
      "Traffic and behavior reports",
      "Monthly performance summaries",
    ],
  },
  {
    icon: Lock,
    title: "Maintenance & Security",
    description:
      "Your website is a business asset. We offer ongoing maintenance to keep it secure, up to date, and performing at its best.",
    includes: [
      "Regular software and plugin updates",
      "Security monitoring and backups",
      "Uptime monitoring",
      "Priority support for issues",
    ],
  },
];

export default function ServicesPage() {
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
          <span className="text-xs uppercase tracking-widest text-[#C9A84C]">What We Offer</span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">Our Services</h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/50 text-sm leading-relaxed">
            A comprehensive suite of web services designed to give local businesses the online presence
            they need to attract customers and grow with confidence.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#050505] py-24 px-6 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-sm border border-[rgba(201,168,76,0.12)] bg-[#080808] p-8 transition-all duration-300 hover:border-[rgba(201,168,76,0.3)] hover:bg-[#0A0A0A]"
              >
                <div className="flex items-start gap-5">
                  <div className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[rgba(201,168,76,0.2)] text-[#C9A84C] transition-colors group-hover:border-[#C9A84C]">
                    <s.icon size={19} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-semibold tracking-wide text-white mb-2">
                      {s.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-white/45 mb-5">
                      {s.description}
                    </p>
                    <ul className="space-y-2">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-white/40">
                          <span className="h-px w-3 bg-[#C9A84C] shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[rgba(201,168,76,0.1)] bg-black py-20 px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Not sure what you need?
          </h2>
          <p className="mt-4 text-sm text-white/50 leading-relaxed">
            Every project is different. Reach out and we&apos;ll help you identify the right
            solution for your business and budget.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#C9A84C] px-7 py-3.5 text-sm font-semibold text-black tracking-wide hover:bg-[#E8D5A3] transition-all duration-200"
          >
            Discuss Your Project <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
