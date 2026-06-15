import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/products'
import Link from 'next/link'

export const metadata = {
  title: 'Shop All — LUNA',
  description: 'Shop the complete LUNA collection. Premium athletic apparel designed for performance and everyday life.',
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="bg-[#fafaf8] border-b border-stone-200/60 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-3">
            <Link href="/" className="hover:text-stone-600 transition-colors">Home</Link>
            {' / '}All Products
          </p>
          <h1 className="text-3xl font-light text-stone-900 tracking-[0.1em]">The Collection</h1>
          <p className="text-stone-400 text-sm font-light mt-2">{products.length} pieces</p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Filter bar */}
        <div className="flex items-center justify-between mb-10 pb-6 border-b border-stone-100">
          <div className="flex gap-6">
            {['All', 'Tops', 'Bottoms', 'Shorts', 'Hoodies', 'Accessories'].map((cat) => (
              <button
                key={cat}
                className={`text-[11px] tracking-[0.15em] uppercase transition-colors ${
                  cat === 'All' ? 'text-stone-900 font-medium' : 'text-stone-400 hover:text-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="hidden sm:flex items-center gap-2 text-stone-400">
            <span className="text-[10px] tracking-[0.15em] uppercase">Sort:</span>
            <select className="text-[11px] text-stone-600 bg-transparent border-none focus:outline-none tracking-wide">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>New Arrivals</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
