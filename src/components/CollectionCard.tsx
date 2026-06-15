"use client";

import Link from "next/link";

interface Props {
  name: string;
  description: string;
  gradient: string;
  accent: string;
  count: string;
}

export default function CollectionCard({
  name,
  description,
  gradient,
  accent,
  count,
}: Props) {
  return (
    <Link href="/shop" className="group block">
      {/* Image placeholder */}
      <div
        className={`relative aspect-[3/4] overflow-hidden ${gradient} mb-5`}
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-700" />
        <div className="absolute bottom-6 left-6">
          <span
            className="text-xs tracking-[0.2em] uppercase font-light px-3 py-1 border border-white/60 text-white/90"
            style={{ background: "rgba(0,0,0,0.2)" }}
          >
            {count} pieces
          </span>
        </div>
        {/* Zoom inner */}
        <div
          className={`absolute inset-0 ${gradient} scale-100 group-hover:scale-105 transition-transform duration-700`}
        />
      </div>

      {/* Text */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-serif text-2xl font-light tracking-widest">
            {name}
          </h3>
          <span
            className={`text-xs tracking-[0.15em] uppercase font-light ${accent}`}
          >
            Explore →
          </span>
        </div>
        <p className="text-luna-slate text-sm font-light leading-relaxed">
          {description}
        </p>
      </div>
    </Link>
  );
}
