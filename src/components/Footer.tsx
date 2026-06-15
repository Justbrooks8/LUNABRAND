import Link from "next/link";

const footerLinks = {
  Brand: [
    { label: "About", href: "/about" },
    { label: "Sustainability", href: "/about" },
    { label: "Careers", href: "/contact" },
    { label: "Press", href: "/contact" },
  ],
  Shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/shop" },
    { label: "Collections", href: "/shop" },
    { label: "Sale", href: "/shop" },
  ],
  Studio: [
    { label: "Classes", href: "/studio" },
    { label: "Schedule", href: "/studio" },
    { label: "Instructors", href: "/studio" },
    { label: "Membership", href: "/studio" },
  ],
  Connect: [
    { label: "Contact", href: "/contact" },
    { label: "Instagram", href: "/contact" },
    { label: "Spotify", href: "/contact" },
    { label: "Newsletter", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-luna-black text-luna-stone">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-12">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-serif text-3xl text-luna-white tracking-[0.3em] font-light block mb-6"
            >
              LUNA
            </Link>
            <p className="text-sm leading-relaxed font-light max-w-xs">
              Move with intention. Premium activewear crafted for those who live
              at the intersection of performance and elegance.
            </p>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-xs tracking-[0.15em] uppercase text-luna-white mb-3">
                Join the community
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent border border-luna-dusk text-luna-white text-sm px-4 py-3 outline-none focus:border-luna-stone transition-colors duration-300 placeholder:text-luna-dusk"
                />
                <button className="bg-luna-white text-luna-black text-xs tracking-[0.15em] uppercase px-5 py-3 hover:bg-luna-stone transition-colors duration-300">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-luna-white font-light mb-6">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-light hover:text-luna-white transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="border-t border-luna-dusk pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-light tracking-wide">
            © 2025 LUNA. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map(
              (item) => (
                <Link
                  key={item}
                  href="/contact"
                  className="text-xs font-light hover:text-luna-white transition-colors duration-300"
                >
                  {item}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
