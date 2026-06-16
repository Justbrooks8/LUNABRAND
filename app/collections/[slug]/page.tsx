import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCollectionBySlug, collections } from '@/lib/collections'
import { getProductsByCollection } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

interface CollectionPageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: CollectionPageProps) {
  const collection = getCollectionBySlug(params.slug)
  if (!collection) return {}
  return {
    title: `${collection.name} Collection — LUNA`,
    description: collection.description,
  }
}

export default function CollectionPage({ params }: CollectionPageProps) {
  const collection = getCollectionBySlug(params.slug)
  if (!collection) notFound()

  const collectionProducts = getProductsByCollection(params.slug)

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div
        className="relative py-24 px-6 text-center overflow-hidden"
        style={{ backgroundColor: collection.bgColor }}
      >
        {/* Subtle gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, ${collection.accentColor}15 0%, transparent 70%)`,
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.2em] uppercase mb-4" style={{ color: `${collection.textColor}60` }}>
            <Link href="/collections" className="hover:opacity-80 transition-opacity">Collections</Link>
            {' / '}{collection.name}
          </p>
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-[0.2em] mb-4"
            style={{ color: collection.textColor }}
          >
            {collection.name}
          </h1>
          <p
            className="text-sm tracking-[0.1em] uppercase mb-6 font-light"
            style={{ color: `${collection.textColor}70` }}
          >
            {collection.subtitle}
          </p>
          <div className="w-12 h-px mx-auto mb-8" style={{ backgroundColor: `${collection.accentColor}60` }} />
          <p
            className="font-light leading-relaxed text-sm sm:text-base max-w-xl mx-auto"
            style={{ color: `${collection.textColor}80` }}
          >
            {collection.description}
          </p>
        </div>
        {/* Color accent dot */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
          style={{ backgroundColor: collection.accentColor }}
        />
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <p className="text-[11px] tracking-[0.15em] uppercase text-stone-400">
            {collectionProducts.length} piece{collectionProducts.length !== 1 ? 's' : ''}
          </p>
          <Link href="/products" className="text-[11px] tracking-[0.15em] uppercase text-stone-400 hover:text-stone-700 transition-colors border-b border-stone-200 pb-0.5">
            View All Products
          </Link>
        </div>

        {collectionProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {collectionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-stone-400 font-light">More pieces coming soon.</p>
          </div>
        )}
      </div>

      {/* Other collections */}
      <div className="border-t border-stone-100 py-16 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-10 text-center">Explore More</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {collections
              .filter(c => c.slug !== params.slug)
              .slice(0, 4)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  className="group aspect-square relative overflow-hidden"
                >
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundColor: c.bgColor }}
                  />
                  <div className="relative z-10 h-full flex flex-col justify-end p-4">
                    <p
                      className="text-xs tracking-[0.2em] uppercase font-medium"
                      style={{ color: c.textColor }}
                    >
                      {c.name}
                    </p>
                    <p
                      className="text-[10px] font-light opacity-50 tracking-wide"
                      style={{ color: c.textColor }}
                    >
                      {c.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
