"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { collections, colors, type CollectionName } from "@/lib/tokens";

// ─── Sub-components ────────────────────────────────────────────────────────

function LunaWordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="LUNA ACTIVE — Home"
      className={`font-display text-[17px] tracking-[0.18em] uppercase font-medium select-none hover:opacity-70 transition-opacity duration-200 ${className}`}
      style={{ fontFamily: "var(--font-display)" }}
    >
      LUNA
    </Link>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="relative text-[11px] tracking-[0.22em] uppercase font-normal group"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {children}
      <span
        className="absolute -bottom-0.5 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full"
        aria-hidden
      />
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <line
        x1="11.5"
        y1="11.5"
        x2="15.5"
        y2="15.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CartIcon({ count = 0 }: { count?: number }) {
  return (
    <button
      aria-label={`Cart (${count} items)`}
      className="relative hover:opacity-70 transition-opacity duration-200"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M1.5 1.5h2l2.7 7.65a1 1 0 0 0 .95.68h6.41a1 1 0 0 0 .95-.69l1.49-4.64H4.5"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="6.5" cy="14.5" r="1" fill="currentColor" />
        <circle cx="13.5" cy="14.5" r="1" fill="currentColor" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-current text-[9px] flex items-center justify-center text-[--surface] leading-none">
          {count}
        </span>
      )}
    </button>
  );
}

// ─── Collections Mega-Menu ─────────────────────────────────────────────────

function CollectionsMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      key="collections-menu"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
      className="absolute top-full left-0 right-0 border-t z-50"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        boxShadow: "0 12px 40px rgba(20,20,20,0.06)",
      }}
      onMouseLeave={onClose}
    >
      <div className="max-w-[1200px] mx-auto px-8 py-10">
        <div className="grid grid-cols-8 gap-0">
          {collections.map((name) => {
            const col = colors.collections[name as CollectionName];
            const isDark =
              name === "serene" || name === "eclipse" || name === "desire";

            return (
              <Link
                key={name}
                href={`/collections/${name}`}
                onClick={onClose}
                className="group flex flex-col items-center gap-3 py-6 px-3 transition-all duration-300"
                style={{ color: "var(--text-secondary)" }}
              >
                {/* Color swatch */}
                <span
                  className="w-10 h-10 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: col.surface, border: `1px solid ${col.accent}22` }}
                  aria-hidden
                />
                {/* Name */}
                <span
                  className="text-[10px] tracking-[0.25em] uppercase block text-center transition-colors duration-200 group-hover:text-[--text-primary]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {name}
                </span>
                {/* Descriptor — single word teaser */}
                <span
                  className="text-[10px] text-center leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    color: "var(--text-secondary)",
                  }}
                >
                  {col.descriptor.split(".")[0]}.
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Mobile Menu ────────────────────────────────────────────────────────────

function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col"
          style={{ backgroundColor: "var(--surface)" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 border-b"
            style={{
              height: "var(--nav-height)",
              borderColor: "var(--border)",
            }}
          >
            <LunaWordmark />
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="hover:opacity-60 transition-opacity duration-200"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <line
                  x1="2"
                  y1="2"
                  x2="16"
                  y2="16"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <line
                  x1="16"
                  y1="2"
                  x2="2"
                  y2="16"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Links */}
          <nav className="flex-1 overflow-y-auto px-6 py-10 flex flex-col gap-0">
            {/* Collections */}
            <div className="mb-8">
              <p
                className="text-[10px] tracking-[0.25em] uppercase mb-5"
                style={{
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Collections
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                {collections.map((name, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                  >
                    <Link
                      href={`/collections/${name}`}
                      onClick={onClose}
                      className="text-[22px] capitalize hover:opacity-50 transition-opacity duration-200"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {name.charAt(0).toUpperCase() + name.slice(1)}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <div
              className="border-t pt-8 flex flex-col gap-5"
              style={{ borderColor: "var(--border)" }}
            >
              {["Shop", "Our Story"].map((label, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 + i * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={`/${label.toLowerCase().replace(" ", "-")}`}
                    onClick={onClose}
                    className="text-[13px] tracking-[0.2em] uppercase hover:opacity-50 transition-opacity duration-200"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Navigation ────────────────────────────────────────────────────────

export default function Navigation() {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={menuRef}
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          backgroundColor: "var(--surface)",
          borderBottom: scrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
        }}
      >
        <nav
          className="max-w-[1440px] mx-auto px-8 md:px-12 flex items-center justify-between"
          style={{ height: "var(--nav-height)" }}
          aria-label="Primary navigation"
        >
          {/* Left — Wordmark */}
          <LunaWordmark />

          {/* Center — Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {/* Collections trigger */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                className="relative text-[11px] tracking-[0.22em] uppercase font-normal group flex items-center gap-1.5 cursor-default"
                style={{ fontFamily: "var(--font-body)" }}
                aria-expanded={collectionsOpen}
                aria-haspopup="true"
              >
                Collections
                <svg
                  width="8"
                  height="5"
                  viewBox="0 0 8 5"
                  fill="none"
                  className={`transition-transform duration-200 ${collectionsOpen ? "rotate-180" : ""}`}
                  aria-hidden
                >
                  <path
                    d="M1 1l3 3 3-3"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" aria-hidden />
              </button>

              <AnimatePresence>
                {collectionsOpen && (
                  <CollectionsMenu onClose={() => setCollectionsOpen(false)} />
                )}
              </AnimatePresence>
            </div>

            <NavLink href="/shop">Shop</NavLink>
            <NavLink href="/about">Our Story</NavLink>
          </div>

          {/* Right — Icons */}
          <div className="flex items-center gap-6">
            {/* Search */}
            <button
              aria-label="Search"
              className="hidden md:flex hover:opacity-60 transition-opacity duration-200"
            >
              <SearchIcon />
            </button>

            {/* Cart */}
            <CartIcon count={0} />

            {/* Mobile hamburger */}
            <button
              className="flex md:hidden flex-col gap-1.5 hover:opacity-60 transition-opacity duration-200"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <span
                className="block w-5 h-px"
                style={{ backgroundColor: "var(--text-primary)" }}
              />
              <span
                className="block w-3.5 h-px"
                style={{ backgroundColor: "var(--text-primary)" }}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
