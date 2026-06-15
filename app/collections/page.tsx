import Link from 'next/link'
import { collections } from '@/lib/collections'

export const metadata = {
  title: 'Collections — LUNA',
  description: 'Explore all LUNA collections. Curated palettes designed for every mood, season, and movement.',
}

export default function CollectionsPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="bg-[#fafaf8] border-b border-stone-200/60 py-16 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-4">Curated For You</p>
          <h1 className="text-4xl font-light text-stone-900 tracking-[0.1em] mb-4">Collections</h1>
          <p className="text-stone-400 font-light text-sm max-w-md mx-auto leading-relaxed">
            Each collection tells a story. Each piece is a chapter.
            Find the palette that speaks to your intention.
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {collections.map((collection, i) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="group relative overflow-hidden"
              style={{ aspectRatio: i === 0 ? '2/1' : '3/2' }}
            >
              {/* Background */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
                style={{ backgroundColor: collection.bgColor }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${collection.accentColor}1a 0%, transparent 70%)`,
                }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-8 lg:p-10">
                <div className="flex items-center justify-between">
                  <div
                    className="w-8 h-8 rounded-full"
                    style={{ backgroundColor: collection.accentColor }}
                  />
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase opacity-50"
                    style={{ color: collection.textColor }}
                  >
                    {collection.subtitle}
                  </span>
                </div>
                <div>
                  <h2
                    className="text-4xl lg:text-5xl font-light tracking-[0.15em] mb-3"
                    style={{ color: collection.textColor }}
                  >
                    {collection.name}
                  </h2>
                  <p
                    className="text-sm font-light leading-relaxed max-w-xs opacity-60 mb-5"
                    style={{ color: collection.textColor }}
                  >
                    {collection.description}
                  </p>
                  <span
                    className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-medium border-b pb-0.5 transition-all duration-300 group-hover:gap-4"
                    style={{ color: collection.textColor, borderColor: `${collection.textColor}30` }}
                  >
                    Explore Collection
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </div>
              </div>

              {/* Accent bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: collection.accentColor }}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
