"use client";

import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

const contactInfo = [
  {
    label: "Studio",
    value: "1247 Abbot Kinney Blvd\nVenice, CA 90291",
  },
  {
    label: "Email",
    value: "hello@lunabrand.co",
  },
  {
    label: "Phone",
    value: "+1 (310) 555-0192",
  },
  {
    label: "Hours",
    value: "Mon–Fri: 9am – 7pm\nSat–Sun: 10am – 5pm",
  },
];

const socials = [
  { label: "Instagram", handle: "@lunabrand" },
  { label: "Spotify", handle: "LUNA Playlists" },
  { label: "YouTube", handle: "LUNA Studio" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-luna-cream pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-4">
              Get in touch
            </p>
            <h1 className="font-serif text-6xl lg:text-8xl font-light">Contact</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Main */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimatedSection>
              <h2 className="font-serif text-3xl font-light mb-10">
                Send us a message
              </h2>

              {submitted ? (
                <div className="bg-luna-cream p-12 text-center">
                  <p className="font-serif text-4xl font-light text-luna-dusk mb-4">
                    Thank you.
                  </p>
                  <p className="text-luna-slate text-sm font-light">
                    We'll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-luna-slate mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-luna-mist px-4 py-3 text-sm font-light outline-none focus:border-luna-stone transition-colors duration-300 bg-transparent"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-luna-slate mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-luna-mist px-4 py-3 text-sm font-light outline-none focus:border-luna-stone transition-colors duration-300 bg-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-luna-slate mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full border border-luna-mist px-4 py-3 text-sm font-light outline-none focus:border-luna-stone transition-colors duration-300 bg-transparent"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-luna-slate mb-2">
                      Message
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-luna-mist px-4 py-3 text-sm font-light outline-none focus:border-luna-stone transition-colors duration-300 bg-transparent resize-none"
                      placeholder="Tell us more..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-luna-black text-luna-white text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-luna-dusk transition-colors duration-300"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-12">
            <AnimatedSection delay={0.2}>
              <div className="space-y-8">
                {contactInfo.map((item) => (
                  <div key={item.label} className="border-t border-luna-mist pt-6">
                    <p className="text-xs tracking-[0.2em] uppercase text-luna-slate mb-2">
                      {item.label}
                    </p>
                    <p className="text-sm font-light text-luna-dusk whitespace-pre-line leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="bg-luna-black p-8">
                <p className="text-xs tracking-[0.2em] uppercase text-luna-stone mb-6">
                  Follow along
                </p>
                <div className="space-y-4">
                  {socials.map((s) => (
                    <div key={s.label} className="flex justify-between items-center border-t border-luna-dusk pt-4">
                      <span className="text-xs tracking-[0.15em] uppercase text-luna-stone font-light">
                        {s.label}
                      </span>
                      <span className="text-luna-stone/60 text-sm font-light">
                        {s.handle}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <AnimatedSection>
          <div className="h-64 bg-gradient-to-br from-stone-200 to-stone-300 flex items-center justify-center">
            <p className="text-xs tracking-[0.3em] uppercase text-luna-slate">
              Venice, Los Angeles
            </p>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
