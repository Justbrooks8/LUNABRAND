"use client";

import { useState } from "react";
import Link from "next/link";

interface Props {
  name: string;
  price: string;
  category: string;
  gradient: string;
}

export default function ProductCard({ name, price, category, gradient }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href="/shop">
        <div className={`relative aspect-[3/4] overflow-hidden ${gradient} mb-4`}>
          {/* Overlay on hover */}
          <div
            className={`absolute inset-0 bg-black/40 flex items-end justify-center pb-6 transition-all duration-400 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <button className="text-white text-xs tracking-[0.2em] uppercase border border-white/80 px-6 py-3 hover:bg-white hover:text-black transition-colors duration-300">
              Add to Bag
            </button>
          </div>

          <div
            className={`absolute inset-0 ${gradient} scale-100 group-hover:scale-105 transition-transform duration-700`}
          />
        </div>
      </Link>

      <div>
        <span className="text-xs text-luna-slate tracking-[0.15em] uppercase">
          {category}
        </span>
        <div className="flex justify-between items-center mt-1">
          <h4 className="font-light text-sm">{name}</h4>
          <span className="text-sm font-light">{price}</span>
        </div>
      </div>
    </div>
  );
}
