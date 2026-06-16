'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Product } from '@/lib/products'
import ColorSwatch from './ColorSwatch'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])

  return (
    <div className="product-card group">
      <Link href={`/products/${product.slug}`} className="block">
        {/* Product Image - CSS based */}
        <div className="relative overflow-hidden mb-4 aspect-[3/4]">
          <div
            className="product-card-image w-full h-full flex flex-col items-center justify-center"
            style={{ backgroundColor: selectedColor.hex }}
          >
            {/* Subtle texture overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-black/10" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <span
                className="text-[10px] font-medium tracking-[0.3em] uppercase mb-3 block"
                style={{ color: ['#f0f0ee', '#f5f0e8', '#c8d8e8'].includes(selectedColor.hex) ? '#1a1a1a' : '#ffffff' }}
              >
                LUNA
              </span>
              <span
                className="text-sm font-light tracking-[0.1em] text-center leading-tight"
                style={{ color: ['#f0f0ee', '#f5f0e8', '#c8d8e8'].includes(selectedColor.hex) ? '#1a1a1a99' : '#ffffff99' }}
              >
                {product.shortName}
              </span>
            </div>
            {/* Corner badge */}
            {product.isNew && (
              <div className="absolute top-3 left-3">
                <span className="bg-stone-900 text-white text-[9px] tracking-[0.15em] uppercase px-2 py-1">
                  New
                </span>
              </div>
            )}
            {product.isBestSeller && !product.isNew && (
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 text-stone-800 text-[9px] tracking-[0.15em] uppercase px-2 py-1">
                  Best Seller
                </span>
              </div>
            )}
          </div>
          {/* Quick view overlay on hover */}
          <div className="absolute inset-x-0 bottom-0 py-3 bg-stone-900/90 text-white text-center text-[10px] tracking-[0.2em] uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            Quick View
          </div>
        </div>
      </Link>

      {/* Product Info */}
      <div className="px-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <p className="text-[10px] font-medium tracking-[0.15em] uppercase text-stone-400 mb-1">{product.category}</p>
            <Link href={`/products/${product.slug}`}>
              <h3 className="text-sm font-light text-stone-900 tracking-wide hover:text-stone-600 transition-colors leading-snug">
                {product.shortName}
              </h3>
            </Link>
          </div>
          <p className="text-sm font-medium text-stone-800 whitespace-nowrap">${product.price}</p>
        </div>

        {/* Color Swatches */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {product.colors.slice(0, 6).map((color) => (
            <ColorSwatch
              key={color.slug}
              name={color.name}
              hex={color.hex}
              selected={selectedColor.slug === color.slug}
              onClick={() => setSelectedColor(color)}
              size="sm"
            />
          ))}
          {product.colors.length > 6 && (
            <span className="text-[10px] text-stone-400 self-center">+{product.colors.length - 6}</span>
          )}
        </div>
        {selectedColor && (
          <p className="text-[10px] text-stone-400 mt-1.5 tracking-wide">{selectedColor.name}</p>
        )}
      </div>
    </div>
  )
}
