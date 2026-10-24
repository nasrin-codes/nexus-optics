import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function PromoTicker() {
  return (
    <div className="w-full bg-white text-black py-2.5 px-4 overflow-hidden border-b border-zinc-200">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="text-[11px] md:text-xs font-bold tracking-wider uppercase text-zinc-900">
          ✨ Virtual Try-On Engine Live — Free Home Trial Framework Extended
        </p>
        <Link to="/lab" className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-zinc-900 hover:opacity-70 transition-opacity">
          <span>Scan Script</span>
          <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}