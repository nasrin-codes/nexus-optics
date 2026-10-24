import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import { Eye, ShoppingBag, Menu, X, ShieldCheck } from 'lucide-react';
import PromoTicker from './PromoTicker';

export default function GlobalLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#090A0F] text-white flex flex-col antialiased selection:bg-white selection:text-black">
      <PromoTicker />

      {/* FIXED FLOATING NAVBAR HOUSING CONTAINER */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-[#090A0F]/90 backdrop-blur-md py-3 border-zinc-800 shadow-lg' 
          : 'bg-[#090A0F] py-5 border-transparent'
      }`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Mobile Hamburguer Toggle */}
          <button 
            className="lg:hidden text-white hover:text-zinc-400 transition-colors" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Luxury Typography Logo */}
          <Link to="/" className="flex items-center gap-2 group text-white no-underline">
            <Eye className="text-white group-hover:rotate-12 transition-transform duration-300" size={24} />
            <span className="font-extrabold text-lg tracking-wider font-mono">NEXUS<span className="text-zinc-500 font-light">OPTICS</span></span>
          </Link>
          
          {/* Central Nav Links */}
          <div className={`fixed lg:relative top-[73px] lg:top-0 left-0 w-full lg:w-auto h-screen lg:h-auto bg-[#090A0F] lg:bg-transparent p-8 lg:p-0 flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8 transition-transform duration-300 lg:transform-none z-40 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}>
            <NavLink to="/" end className={({ isActive }) => `text-sm font-semibold tracking-wide transition-colors ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`} onClick={() => setMobileMenuOpen(false)}>Studio Home</NavLink>
            <NavLink to="/catalog" className={({ isActive }) => `text-sm font-semibold tracking-wide transition-colors ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`} onClick={() => setMobileMenuOpen(false)}>Lens Matrix</NavLink>
            <NavLink to="/lab" className={({ isActive }) => `text-sm font-semibold tracking-wide transition-colors ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`} onClick={() => setMobileMenuOpen(false)}>Prescription Lab</NavLink>
          </div>

          {/* Utilities Bag */}
          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-white hover:text-zinc-300 transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-black font-mono text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </nav>

      {/* VIEWPORT FILLER MAIN STAGE */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-6">
        {children}
      </main>

      {/* STABLE Enterprise TRUST FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950 mt-auto py-12">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="max-w-sm space-y-3">
            <div className="flex items-center gap-2">
              <Eye size={18} />
              <span className="font-bold font-mono">NEXUSOPTICS</span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">Next-generation biometric ocular engineering frameworks. Delivering medical-grade optical precision.</p>
          </div>
          <div className="inline-flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800 text-[11px] text-zinc-400 font-medium">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>FDA & CE Certified Optics Facilities</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
