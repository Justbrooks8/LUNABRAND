"use client";

import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import ProductCard from "@/components/ProductCard";

const allProducts = [
  { name: "Cloud Legging", price: "$148", category: "Bottoms", gradient: "bg-gradient-to-br from-stone-200 to-stone-400" },
  { name: "Movement Crop", price: "$88", category: "Tops", gradient: "bg-gradient-to-br from-slate-300 to-slate-500" },
  { name: "Drift Pullover", price: "$168", category: "Outerwear", gradient: "bg-gradient-to-br from-stone-700 to-stone-900" },
  { name: "Flow Short", price: "$98", category: "Bottoms", gradient: "bg-gradient-to-br from-rose-100 to-rose-300" },
  { name: "Still Bra", price: "$68", category: "Tops", gradient: "bg-gradient-to-br from-indigo-200 to-indigo-400" },
  { name: "Ground Jacket", price: "$248", category: "Outerwear", gradient: "bg-gradient-to-br from-teal-700 to-teal-900" },
  { name: "Ease Legging", price: "$138", category: "Bottoms", gradient: "bg-gradient-to-br from-indigo-100 to-slate-300" },
  { name: "Breathe Tank", price: "$72", category: "Tops", gradient: "bg-gradient-to-br from-rose-200 to-stone-300" },
  { name: "Wander Cap", price: "$48", category: "Accessories", gradient: "bg-gradient-to-br from-stone-300 to-stone-500" },
  { name: "Rest Robe", price: "$198", category: "Outerwear", gradient: "bg-gradient-to-br from-amber-100 to-stone-300" },
  { name: "Ritual Sock", price: "$24", category: "Accessories", gradient: "bg-gradient-to-br from-slate-200 to-slate-400" },
  { name: "Align Short", price: "$108", category: "Bottoms", gradient: "bg-gradient-to-br from-teal-200 to-slate-400" },
];

const categories = ["All", "Tops", "Bottoms", "Outerwear", "Accessories"];
const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Newest"];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("Featured");

  const filtered =
    activeCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-luna-cream pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-4">
              Spring 2025
            </p>
            <h1 className="font-serif text-6xl lg:text-8xl font-light">Shop</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-luna-mist pb-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs tracking-[0.15em] uppercase px-5 py-2 transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-luna-black text-luna-white"
                    : "border border-luna-mist text-luna-slate hover:border-luna-stone hover:text-luna-dusk"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3">
            <span className="text-xs tracking-[0.15em] uppercase text-luna-slate">
              Sort:
            </span>
            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value)}
              className="text-xs tracking-[0.1em] border border-luna-mist px-4 py-2 bg-transparent text-luna-dusk outline-none cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="text-xs text-luna-slate mb-8 font-light">
          {filtered.length} products
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
          {filtered.map((product, i) => (
            <AnimatedSection key={product.name} delay={i * 0.05}>
              <ProductCard {...product} />
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  );
}
