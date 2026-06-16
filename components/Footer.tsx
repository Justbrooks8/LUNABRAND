import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-2xl font-light tracking-[0.3em] text-white mb-4">LUNA</div>
            <p className="text-[11px] tracking-[0.15em] uppercase text-stone-500 mb-6">Move With Intention</p>
            <p className="text-sm font-light text-stone-400 leading-relaxed">
              Movement. Motion. Meaning. Premium athletic apparel engineered for those who move with purpose.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase text-stone-500 mb-5">Shop</h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Best Sellers', 'Tops', 'Bottoms', 'Shorts', 'Hoodies', 'Accessories'].map((item) => (
                <li key={item}>
                  <Link href="/products" className="text-sm font-light text-stone-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase text-stone-500 mb-5">Collections</h4>
            <ul className="space-y-3">
              {['CALM', 'ECLIPSE', 'BALANCED', 'SERENE', 'BLISS', 'PURE', 'ESSENCE', 'DESIRE'].map((item) => (
                <li key={item}>
                  <Link href={`/collections/${item.toLowerCase()}`} className="text-sm font-light text-stone-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase text-stone-500 mb-5">Company</h4>
            <ul className="space-y-3">
              {['About', 'Journal', 'Sustainability', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <Link href="/about" className="text-sm font-light text-stone-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <h4 className="text-[10px] font-medium tracking-[0.2em] uppercase text-stone-500 mb-4">Follow</h4>
              <div className="flex gap-3">
                {['IG', 'TK', 'YT'].map((s) => (
                  <button key={s} className="w-8 h-8 border border-stone-700 text-stone-500 hover:border-white hover:text-white transition-colors text-[10px] tracking-wider">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-stone-600 tracking-wider">
            &copy; {new Date().getFullYear()} LUNA. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
              <Link key={item} href="#" className="text-[11px] text-stone-600 hover:text-stone-400 transition-colors tracking-wider">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
