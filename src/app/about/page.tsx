import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const values = [
  {
    label: "Minimalism",
    description: "We remove everything that isn't necessary. Every stitch, every seam, every detail exists for a reason.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 stroke-current">
        <line x1="4" y1="16" x2="28" y2="16" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Wellness",
    description: "Health isn't a destination — it's a practice. We design for the whole person, not just the workout.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 stroke-current">
        <circle cx="16" cy="16" r="12" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="4" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Luxury",
    description: "Premium is a feeling, not a price. We source the finest materials from partners who share our standards.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 stroke-current">
        <polygon points="16,4 20,12 28,13 22,20 24,28 16,24 8,28 10,20 4,13 12,12" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Movement",
    description: "We believe the body was made to move. Our garments are engineered to extend your range, not restrict it.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 stroke-current">
        <path d="M6 26 L16 6 L26 26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 20 L22 20" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Simplicity",
    description: "The most powerful things in life are simple. We strip away complexity so you can focus on what matters.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 stroke-current">
        <rect x="8" y="8" width="16" height="16" strokeWidth="1.5" />
      </svg>
    ),
  },
];

const milestones = [
  { year: "2019", label: "Founded in Los Angeles" },
  { year: "2020", label: "First collection launched" },
  { year: "2022", label: "Studio by LUNA opens" },
  { year: "2023", label: "Global expansion begins" },
  { year: "2025", label: "1M+ community members" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-900 to-zinc-900 pt-40 pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <p className="text-xs tracking-[0.3em] uppercase text-luna-stone mb-6">
              Our Story
            </p>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-luna-white font-light leading-none max-w-5xl">
              Born from
              <br />
              <em className="italic">stillness.</em>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          <AnimatedSection>
            <h2 className="font-serif text-4xl lg:text-5xl font-light leading-tight mb-8">
              We started with a single question: what should it feel like to move?
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="space-y-6 text-luna-dusk font-light leading-relaxed lg:pt-4">
              <p>
                LUNA was founded in Los Angeles in 2019 by a small team of
                athletes, designers, and wellness practitioners who were tired of
                choosing between performance and beauty.
              </p>
              <p>
                We believed — and still believe — that your activewear should
                feel as good as it looks. That the materials touching your skin
                during your most honest moments should be extraordinary. That
                luxury and movement are not opposing forces.
              </p>
              <p>
                Today, LUNA is worn by thousands of athletes, yogis, and everyday
                movers across the globe — all united by the belief that the way
                we move shapes the way we live.
              </p>
              <Link
                href="/studio"
                className="inline-block text-xs tracking-[0.2em] uppercase border-b border-luna-black pb-1 mt-4 hover:text-luna-slate hover:border-luna-slate transition-colors duration-300"
              >
                Visit Studio by LUNA →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="bg-luna-cream py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-4">
              What we stand for
            </p>
            <h2 className="font-serif text-5xl lg:text-6xl font-light">Our values</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.label} delay={i * 0.1}>
                <div className="bg-luna-white p-8 h-full">
                  <div className="text-luna-dusk mb-5">{v.icon}</div>
                  <h3 className="font-serif text-2xl font-light mb-4">{v.label}</h3>
                  <p className="text-luna-slate text-sm leading-relaxed font-light">
                    {v.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-luna-black py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection className="mb-16">
            <h2 className="font-serif text-5xl text-luna-white font-light">
              Our journey
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {milestones.map((m, i) => (
              <AnimatedSection key={m.year} delay={i * 0.1}>
                <div className="border-t border-luna-dusk pt-6">
                  <p className="font-serif text-3xl text-luna-gold font-light mb-2">
                    {m.year}
                  </p>
                  <p className="text-luna-stone text-sm font-light">{m.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team placeholder */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-28">
        <AnimatedSection className="mb-16">
          <h2 className="font-serif text-5xl font-light">The people behind LUNA</h2>
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {["Founder & CEO", "Creative Director", "Head of Design", "Wellness Director"].map(
            (role, i) => (
              <AnimatedSection key={role} delay={i * 0.1}>
                <div className="group">
                  <div className="aspect-[3/4] bg-gradient-to-br from-stone-200 to-stone-400 mb-4 overflow-hidden">
                    <div className="w-full h-full group-hover:scale-105 transition-transform duration-700 bg-gradient-to-br from-stone-200 to-stone-400" />
                  </div>
                  <p className="font-serif text-lg font-light">LUNA Team</p>
                  <p className="text-xs text-luna-slate tracking-[0.1em] uppercase mt-1">
                    {role}
                  </p>
                </div>
              </AnimatedSection>
            )
          )}
        </div>
      </section>
    </>
  );
}
