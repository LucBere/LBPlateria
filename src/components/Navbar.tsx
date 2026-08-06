import { useState } from 'react';

interface NavbarProps {
  cartItemCount: number;
  onCartClick: () => void;
}

const categories = ['Mates', 'Bombillas', 'Termos', 'Joyería'];

export default function Navbar({ cartItemCount, onCartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:shadow-amber-500/40 transition-shadow">
              <span className="text-slate-900 font-bold text-lg">LB</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
              LBPlateria
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {categories.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase()}`}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 transition-all duration-200"
              >
                {cat}
              </a>
            ))}
          </div>

          {/* Cart + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCartClick}
              className="relative p-2.5 rounded-xl bg-slate-800/80 hover:bg-amber-500/20 border border-slate-700/50 hover:border-amber-500/30 transition-all duration-200 group"
              aria-label="Carrito de compras"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-slate-300 group-hover:text-amber-300 transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[11px] font-bold text-slate-900 shadow-lg shadow-amber-500/30 ring-2 ring-slate-900">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Mobile toggle */}
            <button
              type="button"
              className="md:hidden p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 text-slate-300 hover:text-amber-300 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-700/50 bg-slate-900/95 backdrop-blur-xl">
          <div className="px-4 py-3 space-y-1">
            {categories.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase()}`}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
