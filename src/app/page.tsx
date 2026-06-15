"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CollectionCard from "@/components/CollectionCard";
import ProductCard from "@/components/ProductCard";

const collections = [
  {
    name: "CALM",
    description: "Soft, breathable layers for stillness and recovery.",
    gradient: "bg-gradient-to-br from-slate-300 via-stone-200 to-slate-400",
    accent: "text-slate-500",
    count: "18",
  },
  {
    name: "ECLIPSE",
    description: "Dark-toned performance wear for high-intensity movement.",
    gradient: "bg-gradient-to-br from-stone-800 via-zinc-700 to-stone-900",
    accent: "text-stone-400",
    count: "24",
  },
  {
    name: "BLISS",
    description: "Warm neutrals designed for ease, flow, and intention.",
    gradient: "bg-gradient-to-br from-rose-100 via-stone-200 to-rose-200",
    accent: "text-rose-400",
    count: "15",
  },
  {
    name: "BALANCED",
    description: "Versatile silhouettes that transition from studio to street.",
    gradient: "bg-gradient-to-br from-teal-700 via-emerald-800 to-teal-900",
    accent: "text-teal-300",
    count: "21",
  },
  {
    name: "SERENE",
    description: "Elevated essentials in muted tones for quiet confidence.",
    gradient: "bg-gradient-to-br from-indigo-200 via-slate-300 to-indigo-300",
    accent: "text-indigo-500",
    count: "12",
  },
];

const products = [
  { name: "Cloud Legging", price: "$148", category: "Bottoms", gradient: "bg-gradient-to-br from-stone-200 to-stone-400" },
  { name: "Movement Crop", price: "$88", category: "Tops", gradient: "bg-gradient-to-br from-slate-300 to-slate-500" },
  { name: "Drift Pullover", price: "$168", category: "Outerwear", gradient: "bg-gradient-to-br from-stone-700 to-stone-900" },
  { name: "Flow Short", price: "$98", category: "Bottoms", gradient: "bg-gradient-to-br from-rose-100 to-rose-300" },
  { name: "Still Bra", price: "$68", category: "Tops", gradient: "bg-gradient-to-br from-indigo-200 to-indigo-400" },
  { name: "Ground Jacket", price: "$248", category: "Outerwear", gradient: "bg-gradient-to-br from-teal-700 to-teal-900" },
];

const trustItems = [
  { icon: "✦", label: "Free Shipping", sub: "On orders over $150" },
  { icon: "◈", label: "Sustainable Materials", sub: "Recycled & ethical" },
  { icon: "◆", label: "Lifetime Guarantee", sub: "Wear it forever" },
  { icon: "○", label: "1% for the Planet", sub: "We give back" },
];

const marqueeItems = [
  "Move with intention",
  "Wear your practice",
  "Live in motion",
  "Crafted for stillness",
  "Find your flow",
  "Move with intention",
  "Wear your practice",
  "Live in motion",
  "Crafted for stillness",
  "Find your flow",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-screen bg-gradient-to-br from-stone-900 via-zinc-800 to-stone-950 flex items-end pb-24 lg:pb-32 overflow-hidden">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_#b8964e_0%,_transparent_60%)]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_bottom_left,_#c9c3bb_0%,_transparent_60%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-luna-stone text-xs tracking-[0.4em] uppercase mb-6 font-light">
              New Collection — Spring 2025
            </p>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-luna-white font-light leading-none tracking-tight mb-8 max-w-4xl">
              Move with
              <br />
              <em className="italic">intention.</em>
            </h1>
            <p className="text-luna-stone text-lg font-light max-w-md mb-10 leading-relaxed">
              Premium activewear for those who live at the intersection of
              performance, wellness, and elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/shop"
                className="inline-block bg-luna-white text-luna-black text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-luna-cream transition-colors duration-300"
              >
                Shop Now
              </Link>
              <Link
                href="/studio"
                className="inline-block border border-luna-white/50 text-luna-white text-xs tracking-[0.2em] uppercase px-10 py-4 hover:border-luna-white transition-colors duration-300"
              >
                Studio by LUNA
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-luna-stone text-xs tracking-[0.2em] uppercase font-light">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-luna-stone to-transparent"
          />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-luna-mist bg-luna-cream py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              className="font-serif text-base italic text-luna-dusk mx-12 flex items-center gap-12"
            >
              {item}
              <span className="font-sans text-luna-gold not-italic text-xs">◆</span>
            </span>
          ))}
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-36">
        <AnimatedSection className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-3">
                Our Collections
              </p>
              <h2 className="font-serif text-5xl lg:text-6xl font-light">
                Find your state
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs tracking-[0.2em] uppercase border-b border-luna-black pb-1 hover:text-luna-slate hover:border-luna-slate transition-colors duration-300 self-start md:self-end"
            >
              View all collections →
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {collections.map((col, i) => (
            <AnimatedSection key={col.name} delay={i * 0.1}>
              <CollectionCard {...col} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-luna-black text-luna-white py-24 lg:py-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-luna-stone mb-6">
                  The LUNA Philosophy
                </p>
                <blockquote className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-luna-white mb-8">
                  "Clothing should feel like a
                  <em className="italic text-luna-gold"> second skin.</em>"
                </blockquote>
                <Link
                  href="/about"
                  className="text-xs tracking-[0.2em] uppercase border-b border-luna-stone pb-1 text-luna-stone hover:border-luna-white hover:text-luna-white transition-colors duration-300"
                >
                  Our story →
                </Link>
              </div>
              <div className="space-y-8">
                {[
                  { label: "Minimalism", text: "Every seam serves a purpose. Nothing is added without intention." },
                  { label: "Wellness", text: "We design for the whole person — body, mind, and movement practice." },
                  { label: "Luxury", text: "Premium materials sourced with care from partners who share our values." },
                ].map((item) => (
                  <div key={item.label} className="border-t border-luna-dusk pt-6">
                    <h4 className="font-serif text-lg text-luna-white font-light mb-2">
                      {item.label}
                    </h4>
                    <p className="text-luna-stone text-sm font-light leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-36">
        <AnimatedSection className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-luna-slate mb-3">
                Featured
              </p>
              <h2 className="font-serif text-5xl lg:text-6xl font-light">
                New arrivals
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs tracking-[0.2em] uppercase border-b border-luna-black pb-1 hover:text-luna-slate hover:border-luna-slate transition-colors duration-300 self-start md:self-end"
            >
              Shop all →
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, i) => (
            <AnimatedSection key={product.name} delay={i * 0.08}>
              <ProductCard {...product} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* STUDIO TEASER */}
      <section className="bg-gradient-to-br from-stone-900 via-zinc-900 to-stone-950 py-28 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.3em] uppercase text-luna-stone mb-6">
                Studio by LUNA
              </p>
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-luna-white leading-tight mb-8">
                Your practice,
                <br />
                <em className="italic">elevated.</em>
              </h2>
              <p className="text-luna-stone font-light leading-relaxed mb-10 text-lg">
                Breathwork, strength, yoga nidra, and movement meditation — led
                by world-class instructors in an intimate setting designed for
                deep practice.
              </p>
              <Link
                href="/studio"
                className="inline-block border border-luna-white/50 text-luna-white text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-luna-white hover:text-luna-black transition-all duration-300"
              >
                Explore the studio →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-luna-mist bg-luna-cream py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustItems.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center gap-3">
                <span className="text-2xl text-luna-gold">{item.icon}</span>
                <div>
                  <p className="text-xs tracking-[0.15em] uppercase font-light text-luna-dusk">
                    {item.label}
                  </p>
                  <p className="text-xs text-luna-slate mt-1">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
