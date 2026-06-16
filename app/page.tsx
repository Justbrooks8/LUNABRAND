import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { products, getBestSellers } from '@/lib/products'
import { collections } from '@/lib/collections'

export default function HomePage() {
  const bestSellers = getBestSellers()
  const featured = products.slice(0, 4)

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 30%, #2a2a2a 60%, #1a1a2a 100%)',
          }}
        />
        {/* Subtle texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 60%),
                              radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.03) 0%, transparent 40%)`,
          }}
        />
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Content */}
        <div className="relative z-10 text-center text-white px-6">
          <p className="text-xs tracking-ultra uppercase text-white/50 mb-8 animate-fade-in">
            Move With Intention
          </p>
          <h1
            className="text-[80px] sm:text-[120px] lg:text-[160px] xl:text-[200px] font-light leading-none tracking-ultra animate-fade-in animate-delay-100"
            style={{ letterSpacing: '0.3em' }}
          >
            LUNA
          </h1>
          <div className="w-16 h-px bg-white/30 mx-auto my-8 animate-fade-in animate-delay-200" />
          <p className="text-sm sm:text-base font-light tracking-widest text-white/70 mb-12 animate-fade-in animate-delay-300">
            Movement. Motion. Meaning.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animate-delay-400">
            <Link
              href="/products"
              className="bg-white text-stone-900 px-10 py-4 text-xs tracking-widest uppercase font-semibold hover:bg-stone-100 transition-colors duration-300 min-w-[180px] text-center"
            >
              Shop Collection
            </Link>
            <Link
              href="/about"
              className="border border-white/50 text-white px-10 py-4 text-xs tracking-widest uppercase font-medium hover:border-white hover:bg-white/10 transition-all duration-300 min-w-[180px] text-center"
            >
              Explore Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-fade-in animate-delay-400">
          <span className="text-[9px] tracking-ultra uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/30 animate-pulse" />
        </div>
      </section>

      {/* Brand Statement */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-ultra uppercase text-stone-400 mb-10">Our Philosophy</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-stone-900 leading-tight mb-8" style={{ letterSpacing: '0.08em' }}>
            Movement. Motion. Meaning.
          </h2>
          <div className="w-12 h-px bg-stone-300 mx-auto mb-10" />
          <p className="text-stone-500 font-light leading-relaxed text-base sm:text-lg mb-4">
            At LUNA, movement is more than exercise.
          </p>
          <p className="text-stone-400 font-light leading-relaxed text-sm sm:text-base">
            It is intention brought to life. Designed for performance.<br className="hidden sm:block" />
            Built for recovery. Created for everyday motion.
          </p>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-10 pb-24 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-ultra uppercase text-stone-400 mb-3">Featured</p>
              <h2 className="text-2xl sm:text-3xl font-light text-stone-900" style={{ letterSpacing: '0.08em' }}>
                The Collection
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors border-b border-stone-300 pb-0.5 hidden sm:block"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Link href="/products" className="text-xs tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors border-b border-stone-300 pb-0.5">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Full-width Campaign Section */}
      <section className="relative h-[500px] sm:h-[640px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(160deg, #1a2744 0%, #0d1520 50%, #1a1a2a 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(ellipse at 70% 40%, rgba(100,140,200,0.2) 0%, transparent 60%)`,
          }}
        />
        <div className="relative z-10 h-full flex items-center px-6">
          <div className="max-w-[1440px] mx-auto w-full">
            <div className="max-w-xl">
              <p className="text-xs tracking-ultra uppercase text-white/40 mb-6">Designed For Motion</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-8" style={{ letterSpacing: '0.06em' }}>
                Train.<br />Travel.<br />Live.
              </h2>
              <p className="text-white/50 font-light leading-relaxed mb-10 text-sm">
                Every garment engineered for the full spectrum of movement.
                From the gym to the street, from sunrise to sunset.
              </p>
              <Link
                href="/collections"
                className="inline-block border border-white/40 text-white/80 px-8 py-3.5 text-[11px] tracking-widest uppercase hover:border-white hover:text-white transition-all duration-300"
              >
                Explore Collections
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Showcase */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-ultra uppercase text-stone-400 mb-4">Curated For You</p>
            <h2 className="text-2xl sm:text-3xl font-light text-stone-900" style={{ letterSpacing: '0.08em' }}>
              Collections
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group relative overflow-hidden aspect-square"
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundColor: collection.bgColor }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${collection.accentColor}22 0%, transparent 60%)`,
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6">
                  <p
                    className="text-xs tracking-ultra uppercase font-bold mb-1"
                    style={{ color: collection.textColor }}
                  >
                    {collection.name}
                  </p>
                  <p
                    className="text-[10px] tracking-wider font-light opacity-60"
                    style={{ color: collection.textColor }}
                  >
                    {collection.subtitle}
                  </p>
                </div>
                {/* Color accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                  style={{ backgroundColor: collection.accentColor }}
                />
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/collections"
              className="inline-block bg-stone-900 text-white px-10 py-4 text-xs tracking-widest uppercase font-medium hover:bg-stone-800 transition-colors duration-300"
            >
              All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 px-6">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-ultra uppercase text-stone-400 mb-3">Most Loved</p>
              <h2 className="text-2xl sm:text-3xl font-light text-stone-900" style={{ letterSpacing: '0.08em' }}>
                Best Sellers
              </h2>
            </div>
            <Link href="/products" className="text-xs tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors border-b border-stone-300 pb-0.5 hidden sm:block">
              Shop All
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-stone-900 text-white">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs tracking-ultra uppercase text-white/40 mb-6">Community</p>
          <h2 className="text-3xl sm:text-4xl font-light mb-6" style={{ letterSpacing: '0.08em' }}>
            Stay In Motion
          </h2>
          <p className="text-white/50 font-light leading-relaxed mb-10 text-sm">
            Join the LUNA community for early access, collection releases,
            and exclusive experiences.
          </p>
          <div className="flex gap-0 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-transparent border border-white/20 border-r-0 px-5 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors font-light"
            />
            <button className="bg-white text-stone-900 px-6 py-3.5 text-xs tracking-widest uppercase font-semibold hover:bg-stone-100 transition-colors whitespace-nowrap">
              Join
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
