import Link from 'next/link'

export const metadata = {
  title: 'About — LUNA',
  description: 'The story behind LUNA. Movement. Motion. Meaning.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section
        className="relative py-28 px-6 text-center overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a2a 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 30% 60%, rgba(255,255,255,0.06) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-6">Our Story</p>
          <h1 className="text-5xl sm:text-6xl font-light text-white tracking-[0.15em] mb-6">
            About LUNA
          </h1>
          <div className="w-10 h-px bg-white/20 mx-auto mb-8" />
          <p className="text-white/50 font-light leading-relaxed text-base">
            Movement. Motion. Meaning.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-8">Philosophy</p>
          <h2 className="text-3xl sm:text-4xl font-light text-stone-900 tracking-[0.08em] leading-tight mb-10">
            Movement is more than exercise.<br />
            It is intention brought to life.
          </h2>
          <div className="w-10 h-px bg-stone-200 mx-auto mb-10" />
          <div className="space-y-6 text-stone-500 font-light leading-relaxed text-base">
            <p>
              LUNA was born from a simple but powerful belief: that the clothes we move in should
              honor the intention behind that movement. Every garment we design begins with a question—
              how does this serve the person in motion?
            </p>
            <p>
              We exist at the intersection of performance, mindfulness, and modern design.
              Our pieces are crafted for athletes, for travelers, for those who seek meaning in every stride.
              For those who understand that the way you move through the world is a reflection of who you are.
            </p>
            <p>
              Premium materials. Purposeful construction. Timeless design. That is our commitment to you.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-12 text-center">What We Stand For</p>
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              {
                number: '01',
                title: 'Performance',
                body: 'Every material, every stitch, every cut is engineered to support movement at its highest level. We do not compromise on function.'
              },
              {
                number: '02',
                title: 'Intention',
                body: 'We design with purpose. Each collection is thoughtfully curated to reflect a specific mood, a moment, a state of being.'
              },
              {
                number: '03',
                title: 'Craft',
                body: 'Premium construction is not a feature—it is a standard. We build garments that endure, that improve with wear, that become part of your story.'
              },
            ].map((v) => (
              <div key={v.number} className="border-t border-stone-200 pt-8">
                <p className="text-[10px] tracking-[0.2em] uppercase text-stone-300 mb-3">{v.number}</p>
                <h3 className="text-lg font-light text-stone-900 tracking-[0.08em] mb-4">{v.title}</h3>
                <p className="text-stone-500 font-light text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 bg-stone-900">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: '5', label: 'Core Products' },
            { value: '8', label: 'Collections' },
            { value: '12', label: 'Colorways' },
            { value: '1', label: 'Vision' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-light text-white tracking-[0.1em] mb-2">{stat.value}</p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-stone-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-6">Ready to Move?</p>
        <h2 className="text-3xl font-light text-stone-900 tracking-[0.08em] mb-10">
          Find your intention.
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/products"
            className="bg-stone-900 text-white px-10 py-4 text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-stone-800 transition-colors"
          >
            Shop Collection
          </Link>
          <Link
            href="/collections"
            className="border border-stone-300 text-stone-700 px-10 py-4 text-[11px] tracking-[0.2em] uppercase font-medium hover:border-stone-500 hover:text-stone-900 transition-colors"
          >
            Explore Collections
          </Link>
        </div>
      </section>
    </div>
  )
}
