import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const classes = [
  {
    name: "Breathwork",
    subtitle: "Pranayama & Breath Medicine",
    duration: "60 min",
    level: "All levels",
    description:
      "Conscious breathing techniques to regulate the nervous system, reduce stress, and expand lung capacity. A practice in presence.",
    gradient: "bg-gradient-to-br from-slate-700 to-slate-900",
  },
  {
    name: "Strength Flow",
    subtitle: "Functional Movement",
    duration: "75 min",
    level: "Intermediate",
    description:
      "A dynamic sequence of compound movements designed to build strength, stability, and body awareness through mindful repetition.",
    gradient: "bg-gradient-to-br from-stone-800 to-zinc-900",
  },
  {
    name: "Yoga Nidra",
    subtitle: "Conscious Sleep",
    duration: "45 min",
    level: "All levels",
    description:
      "The ancient practice of yogic sleep — a state between waking and dreaming that restores the body and quiets the mind.",
    gradient: "bg-gradient-to-br from-indigo-800 to-slate-900",
  },
  {
    name: "Movement Lab",
    subtitle: "Somatic Exploration",
    duration: "90 min",
    level: "All levels",
    description:
      "An open, exploratory session combining somatic movement, improvisation, and body-led practice. No choreography. Just presence.",
    gradient: "bg-gradient-to-br from-teal-800 to-stone-900",
  },
];

const instructors = [
  { name: "Aria Chen", role: "Breathwork & Meditation", gradient: "bg-gradient-to-br from-slate-300 to-slate-400" },
  { name: "Marcus Webb", role: "Strength & Movement", gradient: "bg-gradient-to-br from-stone-400 to-stone-600" },
  { name: "Sofia Reyes", role: "Yoga & Nidra", gradient: "bg-gradient-to-br from-rose-200 to-stone-300" },
  { name: "James Okafor", role: "Somatic Therapy", gradient: "bg-gradient-to-br from-teal-300 to-teal-500" },
];

export default function StudioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-950 via-zinc-900 to-stone-900 min-h-screen flex items-center">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_#b8964e_0%,_transparent_70%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
          <AnimatedSection>
            <p className="text-xs tracking-[0.4em] uppercase text-luna-stone mb-8">
              Studio by LUNA
            </p>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-[9rem] text-luna-white font-light leading-none mb-10 max-w-4xl">
              Your
              <br />
              practice,
              <br />
              <em className="italic text-luna-gold">elevated.</em>
            </h1>
            <p className="text-luna-stone text-lg font-light max-w-xl leading-relaxed mb-10">
              A sanctuary for serious practitioners. Intimate classes, world-class
              instruction, and a community built around the transformative power
              of movement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-block bg-luna-gold text-luna-black text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-luna-white transition-colors duration-300"
              >
                Book a Class
              </Link>
              <Link
                href="#classes"
                className="inline-block border border-luna-white/40 text-luna-white text-xs tracking-[0.2em] uppercase px-10 py-4 hover:border-luna-white transition-colors duration-300"
              >
                View Schedule
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Classes */}
      <section id="classes" className="max-w-7xl mx-auto px-6 lg:px-12 py-28">
        <AnimatedSection className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-4">
            The practice
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl font-light">
            Four pillars of movement
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classes.map((cls, i) => (
            <AnimatedSection key={cls.name} delay={i * 0.1}>
              <div className="group relative overflow-hidden">
                <div className={`${cls.gradient} p-10 lg:p-12 h-full min-h-[320px] flex flex-col justify-between transition-all duration-700`}>
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3 className="font-serif text-3xl text-luna-white font-light mb-1">
                        {cls.name}
                      </h3>
                      <p className="text-xs tracking-[0.15em] uppercase text-luna-stone/80">
                        {cls.subtitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-luna-stone/60 text-xs">{cls.duration}</p>
                      <p className="text-luna-stone/60 text-xs">{cls.level}</p>
                    </div>
                  </div>
                  <p className="text-luna-stone text-sm font-light leading-relaxed">
                    {cls.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block mt-8 text-xs tracking-[0.2em] uppercase text-luna-white border-b border-luna-white/40 pb-1 hover:border-luna-white transition-colors duration-300 self-start"
                  >
                    Book this class →
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Instructors */}
      <section className="bg-luna-cream py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-4">
              Who we are
            </p>
            <h2 className="font-serif text-5xl font-light">
              Our instructors
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {instructors.map((inst, i) => (
              <AnimatedSection key={inst.name} delay={i * 0.1}>
                <div className="group">
                  <div className={`aspect-[3/4] ${inst.gradient} overflow-hidden mb-4`}>
                    <div className={`w-full h-full ${inst.gradient} group-hover:scale-105 transition-transform duration-700`} />
                  </div>
                  <h4 className="font-serif text-lg font-light">{inst.name}</h4>
                  <p className="text-xs tracking-[0.1em] uppercase text-luna-slate mt-1">
                    {inst.role}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Membership CTA */}
      <section className="bg-luna-black py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <AnimatedSection>
            <p className="text-xs tracking-[0.3em] uppercase text-luna-stone mb-6">
              Membership
            </p>
            <h2 className="font-serif text-5xl lg:text-7xl text-luna-white font-light mb-8">
              Join the practice
            </h2>
            <p className="text-luna-stone font-light max-w-xl mx-auto mb-10 leading-relaxed">
              Unlimited access to all Studio by LUNA classes, priority booking,
              member-only events, and a 20% discount on all LUNA products.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-luna-gold text-luna-black text-xs tracking-[0.2em] uppercase px-12 py-5 hover:bg-luna-white transition-colors duration-300"
            >
              Start Your Membership
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
