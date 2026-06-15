'use client'

import { useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductBySlug, products, type ProductColor } from '@/lib/products'
import ColorSwatch from '@/components/ColorSwatch'
import ProductCard from '@/components/ProductCard'

interface ProductPageProps {
  params: { slug: string }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0])
  const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes ? product.sizes[2] : null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('details')
  const [added, setAdded] = useState(false)

  const lightColors = ['#f0f0ee', '#f5f0e8', '#c8d8e8', '#8a8f94']
  const isLight = lightColors.includes(selectedColor.hex)

  const related = products.filter(p => p.id !== product.id).slice(0, 4)

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-8 pb-4">
        <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400">
          <Link href="/" className="hover:text-stone-600 transition-colors">Home</Link>
          {' / '}
          <Link href="/products" className="hover:text-stone-600 transition-colors">Shop</Link>
          {' / '}
          <span className="text-stone-600">{product.shortName}</span>
        </p>
      </div>

      {/* Product layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Product visual */}
        <div className="space-y-3">
          {/* Main image */}
          <div
            className="aspect-[4/5] w-full flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: selectedColor.hex }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-black/15" />
            <div className="relative z-10 text-center">
              <p
                className="text-[11px] font-medium tracking-[0.4em] uppercase mb-4"
                style={{ color: isLight ? 'rgba(26,26,26,0.5)' : 'rgba(255,255,255,0.5)' }}
              >
                LUNA
              </p>
              <div
                className="w-20 h-px mx-auto mb-4"
                style={{ backgroundColor: isLight ? 'rgba(26,26,26,0.2)' : 'rgba(255,255,255,0.2)' }}
              />
              <p
                className="text-base font-light tracking-[0.15em]"
                style={{ color: isLight ? 'rgba(26,26,26,0.6)' : 'rgba(255,255,255,0.6)' }}
              >
                {product.shortName}
              </p>
            </div>
            {/* Color name badge */}
            <div className="absolute bottom-5 left-5">
              <span
                className="text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 border"
                style={{
                  color: isLight ? 'rgba(26,26,26,0.6)' : 'rgba(255,255,255,0.6)',
                  borderColor: isLight ? 'rgba(26,26,26,0.15)' : 'rgba(255,255,255,0.15)',
                }}
              >
                {selectedColor.name}
              </span>
            </div>
          </div>

          {/* Thumbnail row */}
          <div className="grid grid-cols-4 gap-2">
            {product.colors.slice(0, 4).map((color) => (
              <button
                key={color.slug}
                onClick={() => setSelectedColor(color)}
                className={`aspect-square transition-all duration-200 ${
                  selectedColor.slug === color.slug ? 'ring-1 ring-stone-900 ring-offset-1' : 'opacity-60 hover:opacity-100'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="flex flex-col">
          {/* Title */}
          <div className="mb-6">
            <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-2">{product.category}</p>
            <h1 className="text-2xl lg:text-3xl font-light text-stone-900 tracking-[0.05em] leading-tight mb-3">
              {product.name}
            </h1>
            <p className="text-xl font-light text-stone-800">${product.price}</p>
          </div>

          <div className="w-full h-px bg-stone-100 mb-6" />

          {/* Description */}
          <p className="text-stone-500 font-light leading-relaxed text-sm mb-8">
            {product.description}
          </p>

          {/* Color */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[11px] tracking-[0.15em] uppercase text-stone-700 font-medium">Color</p>
              <p className="text-[11px] text-stone-400 tracking-wide">{selectedColor.name}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => (
                <ColorSwatch
                  key={color.slug}
                  name={color.name}
                  hex={color.hex}
                  selected={selectedColor.slug === color.slug}
                  onClick={() => setSelectedColor(color)}
                  size="md"
                />
              ))}
            </div>
          </div>

          {/* Size */}
          {product.sizes && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] tracking-[0.15em] uppercase text-stone-700 font-medium">Size</p>
                <button className="text-[11px] text-stone-400 underline underline-offset-2 tracking-wide hover:text-stone-600 transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-10 text-[11px] tracking-wide border transition-all duration-150 ${
                      selectedSize === size
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-8">
            <p className="text-[11px] tracking-[0.15em] uppercase text-stone-700 font-medium mb-3">Quantity</p>
            <div className="flex items-center border border-stone-200 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-light text-stone-900">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-4 text-[11px] tracking-[0.2em] uppercase font-semibold transition-all duration-300 ${
                added
                  ? 'bg-stone-600 text-white'
                  : 'bg-stone-900 text-white hover:bg-stone-800'
              }`}
            >
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
            <button className="w-12 h-14 border border-stone-200 flex items-center justify-center text-stone-400 hover:text-stone-900 hover:border-stone-400 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>

          {/* Shipping note */}
          <div className="flex items-center gap-2 text-stone-400 mb-8">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <span className="text-[11px] tracking-wide font-light">Free shipping on orders over $75</span>
          </div>

          <div className="w-full h-px bg-stone-100 mb-6" />

          {/* Tabs */}
          <div className="flex gap-6 mb-6 border-b border-stone-100">
            {['details', 'features', 'shipping', 'returns'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-[11px] tracking-[0.15em] uppercase capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-stone-900 border-b-2 border-stone-900 -mb-px'
                    : 'text-stone-400 hover:text-stone-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="text-stone-500 font-light text-sm leading-relaxed">
            {activeTab === 'details' && (
              <p>{product.longDescription}</p>
            )}
            {activeTab === 'features' && (
              <ul className="space-y-2">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-stone-300 mt-1">—</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'shipping' && (
              <div className="space-y-3">
                <p>Free standard shipping on orders over $75.</p>
                <p>Standard: 5–7 business days</p>
                <p>Express: 2–3 business days</p>
                <p>Overnight: Next business day</p>
              </div>
            )}
            {activeTab === 'returns' && (
              <div className="space-y-3">
                <p>Free returns within 30 days of delivery.</p>
                <p>Items must be unworn and in original condition with tags attached.</p>
                <p>Final sale items are not eligible for returns.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="border-t border-stone-100 mt-16 pt-16 pb-20 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-2">You May Also Like</p>
              <h2 className="text-xl font-light text-stone-900 tracking-[0.08em]">Related Products</h2>
            </div>
            <Link href="/products" className="text-[11px] tracking-[0.15em] uppercase text-stone-400 hover:text-stone-700 transition-colors border-b border-stone-200 pb-0.5 hidden sm:block">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
