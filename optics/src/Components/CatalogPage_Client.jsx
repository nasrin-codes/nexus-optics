import React, { useState, useMemo, useEffect } from 'react';
import { Shield, X, CheckCircle2, Search, Sparkles, Eye, ArrowUpRight, ScanEye } from 'lucide-react';

import essilor from '../assets/essilor.jpg';
import essilor_ad from '../assets/essilor_ad.jpg';
import essilor_ad_2 from '../assets/essilor_ad_2.jpg';
import zeiss_2 from '../assets/zeiss_2.jpg';
import zeiss_ad_2 from '../assets/zeiss_2.jpg';
import zeiss from '../assets/zeiss_2.jpg';
import seiko from '../assets/seiko.jpg';
import seiko_2 from '../assets/seiko_2.jpg';
import seiko_ad from '../assets/seiko_ad.jpg';
import acuvue from '../assets/acuvue.jpg';
import john_ad from '../assets/john_ad.jpg';
import lens from '../assets/lens.jpg';
import lomb from '../assets/lomb.jpg';
import lomb_ad_2 from '../assets/lomb_ad_2.jpg';
import lomb_3 from '../assets/lomb_3.jpg';
import hoya from '../assets/hoya.jpg';
import hoya_2 from '../assets/hoya_2.jpg';
import hoya_3 from '../assets/hoya_3.jpg';
import hoya_4 from '../assets/hoya_4.jpg';
import roden from '../assets/roden.jpg';
import roden_2 from '../assets/roden_2.jpg';
import roden_3 from '../assets/roden_3.jpg';
import roden_4 from '../assets/roden_4.jpg';
import alcon from '../assets/alcon.jpg';
import alcon_2 from '../assets/alcon_2.jpg';
import alcon_3 from '../assets/alcon_3.jpg';
import alcon_4 from '../assets/alcon_4.jpg';
import tom from '../assets/tom.jpg';
import tom_2 from '../assets/tom_2.jpg';
import tom_3 from '../assets/tom_3.jpg';
import miu from '../assets/miu.jpg';
import miu_2 from '../assets/miu_2.jpg';
import miu_3 from '../assets/miu_3.jpg';
import miu_4 from '../assets/miu_4.jpg';

const BRAND_CATALOG = [
  { id: 'essilor', brandName: ['Es','silor Crizal Sapphire'].join(''), image: essilor, gallery: [essilor, essilor_ad, essilor_ad_2], specTag: 'Anti-Glare Core', miniTag: 'OVAL FIT', parameter: '1.61 Index', price: '₹149', caption: 'See Clearly. Live Beautifully.', tagline: 'Defy glare. Capture clarity.', description: 'Engineered with anti-reflective tech.', features: ['360 Multi-Angular Tech','High Scratch Resistance','Advanced UV Protection'] },
  { id: 'zeiss', brandName: ['Carl ','Zeiss SmartLife'].join(''), image: zeiss_2, gallery: [zeiss_2, zeiss_ad_2, zeiss], specTag: 'SmartView Matrix', miniTag: 'ROUND FIT', parameter: '1.61 Index', price: '₹320', caption: 'Frames That Speak Before You Do.', tagline: 'Precision for the connected eye.', description: 'Optimized for dynamic lifestyle.', features: ['SmartView Design Matrix','Digital Fatigue Optimized','Age-Informed Adaptation'] },
  { id: 'seiko', brandName: ['Sei','ko Vision Elite'].join(''), image: seiko, gallery: [seiko, seiko_2, seiko_ad], specTag: 'Shatterproof Poly', miniTag: 'SQUARE FIT', parameter: '1.67 Index', price: '₹275', caption: 'Crafted for Vision. Designed for Legacy.', tagline: 'Ultra-thin profiles.', description: 'Premium optics with robust materials.', features: ['Aspheric Mapping','Lightweight Profile','Shatterproof Defense'] },
  { id: 'acuvue', brandName: ['Acu','vue Oasys Max'].join(''), image: acuvue, gallery: [acuvue, john_ad, lens], specTag: 'Moisture-Lock', miniTag: 'DAILY FIT', parameter: 'UV Blocking', price: '₹85', caption: 'Clarity is the Ultimate Luxury.', tagline: 'Comfort from dawn to dusk.', description: 'Advanced TearStable tech.', features: ['TearStable Grid','OptiBlue Filtering','Class 1 UV Shield'] },
  { id: 'bausch-lomb', brandName: ['Bausch Lomb Ultra'].join(''), image: lomb, gallery: [lomb_ad_2, lomb_3], specTag: 'Ultra HD Optics', miniTag: 'MONTHLY FIT', parameter: 'High-Oxygen', price: '₹195', caption: 'A Clearer Perspective.', tagline: 'High-definition viewing.', description: 'MoistureSeal engineering.', features: ['MoistureSeal Reservoir','HD Optics','Breathable Matrix'] },
  { id: 'hoya', brandName: ['Hoya MiYOSMART'].join(''), image: hoya, gallery: [hoya_3, hoya_2, hoya_4], specTag: 'DIMS Focus', miniTag: 'KIDS FIT', parameter: '1.59 Index', price: '₹250', caption: 'See Beyond Ordinary.', tagline: 'Slowing myopia progression.', description: 'Innovative D.I.M.S. technology.', features: ['DIMS Ring Structure','Myopia Control','Shock-Absorbent'] },
  { id: 'rodenstock', brandName: ['Roden','stock Biometric'].join(''), image: roden_4, gallery: [roden_3, roden, roden_2], specTag: 'BIG EXACT', miniTag: 'ALL FIT', parameter: '1.67 Index', price: '₹410', caption: 'Vision Tailored to You.', tagline: 'Tailored to your biometrics.', description: 'Uses DNEye scanner data.', features: ['Biometric Glasses','Wide Progressive Zones','Low-Light Contrast'] },
  { id: 'tom-ford', brandName: ['Tom',' Ford Luxury'].join(''), image: tom_2, gallery: [tom, tom_3], specTag: 'Italian Acetate', miniTag: 'HAVANA FIT', parameter: 'Prescription Eligible', price: '₹199', caption: 'Timeless Craftsmanship.', tagline: 'Seductive Italian craftsmanship.', description: 'Masterpiece of elegance.', features: ['Italian Acetate','Gold-Tone T-Bar','Clear Demo Lenses'] },
  { id: 'miu-miu', brandName: ['Miu Miu Logo Series'].join(''), image: miu_4, gallery: [miu_3, miu_2, miu], specTag: 'Metal Accent', miniTag: 'SQUARE FIT', parameter: 'All-Prescription', price: '₹275', caption: 'Bold Creativity Unveiled.', tagline: 'Pushing boundaries.', description: 'Transforms hinge into fashion statement.', features: ['Sculpted Acetate','Metal Hinge Logo','Square Shape'] },
  { id: 'alcon', brandName: ['Alcon Dailies Total1'].join(''), image: alcon, gallery: [alcon_2, alcon_3, alcon_4], specTag: 'Water Gradient', miniTag: 'DAILY FIT', parameter: 'Hydrogel', price: '₹95', caption: 'Moisture You Can Feel.', tagline: 'Cushion of moisture.', description: 'Water-gradient composition.', features: ['Water Gradient Tech','Oxygen Permeability','Smooth Surface'] },
];

// CLIENT VIEW ONLY - No Add/Edit/Delete - Clean for customers
export default function CatalogPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [dynamicProducts, setDynamicProducts] = useState([]);

  const filters = ['All','OVAL FIT','ROUND FIT','SQUARE FIT','DAILY FIT','MONTHLY FIT','KIDS FIT','HAVANA FIT'];
  const captions = ["See Clearly. Live Beautifully.", "Frames That Speak Before You Do.", "Crafted for Vision. Designed for Legacy.", "Clarity is the Ultimate Luxury."];

  useEffect(() => {
    const saved = localStorage.getItem('nexus_optics_catalog');
    if (saved) { try { setDynamicProducts(JSON.parse(saved)); } catch {} }
  }, []);

  const allProducts = useMemo(() => [...BRAND_CATALOG, ...dynamicProducts], [dynamicProducts]);

  const filtered = useMemo(() => {
    return allProducts.filter(item => {
      const s = item.brandName.toLowerCase().includes(search.toLowerCase()) || item.specTag.toLowerCase().includes(search.toLowerCase());
      const f = filter === 'All' || item.miniTag === filter;
      return s && f;
    });
  }, [search, filter, allProducts]);

  return (
    <div style={{ background: '#070A14', minHeight: '100vh', color: '#fff' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .font-display{font-family:'Playfair Display',serif}
        .font-caption{font-family:'Cormorant Garamond',serif}
        .font-ui{font-family:'DM Sans',sans-serif}
        .card-hover{transition: all 0.4s ease;}
        .card-hover:hover{transform: translateY(-8px);}
        .img-zoom{transition: transform 0.8s ease;}
        .card-hover:hover .img-zoom{transform: scale(1.08);}
      `}</style>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)', borderRadius: '999px', padding: '10px 0', overflow: 'hidden', marginBottom: '28px' }}>
          <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 28s linear infinite', whiteSpace: 'nowrap' }}>
            {[...captions, ...captions].map((c,i)=>(<span key={i} className="font-caption" style={{ fontStyle: 'italic', margin: '0 32px', color: '#cbd5e1', fontSize: '13px', letterSpacing: '0.18em' }}>{c} <span style={{ color: 'rgba(103,232,249,0.4)', margin: '0 32px' }}>--</span></span>))}
          </div>
        </div>
        <div style={{ background: 'linear-gradient(135deg, #111827 0%, #0B0F19 100%)', borderRadius: '24px', padding: '32px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="font-ui" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(103,232,249,0.2)', background: 'rgba(103,232,249,0.08)', borderRadius: '999px', padding: '6px 12px', fontSize: '10px', fontWeight: 600, letterSpacing: '0.15em', color: '#a5f3fc' }}><Sparkles size={10}/> PREMIUM CATALOG MATRIX</div>
            <h1 className="font-display" style={{ fontSize: '38px', color: '#fff', marginTop: '12px', lineHeight: 1 }}>The Framing <span className="font-caption" style={{ fontStyle: 'italic', color: '#94A3B8' }}>Blueprint Grid.</span></h1>
            <p className="font-ui" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '8px' }}>Precision frames, tailored to your prescription and lifestyle. Client view only.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '11px 14px' }}>
              <Search size={16} color="#64748B" />
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search frames..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', width: '220px', color: '#fff' }} />
            </div>
            <button className="font-ui" style={{ background: '#fff', color: '#000', borderRadius: '12px', padding: '11px 16px', border: 'none', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 600 }}><ScanEye size={14}/> {filtered.length} Frames</button>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', overflowX: 'auto' }}>
          {filters.map(f=>(
            <button key={f} onClick={()=>setFilter(f)} className="font-ui" style={{ padding: '9px 18px', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.1)', background: filter===f ? '#fff' : 'rgba(255,255,255,0.04)', color: filter===f ? '#000' : 'rgba(255,255,255,0.5)', fontSize: '11px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>{f}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '24px' }}>
          {filtered.map(item=>(
            <div key={item.id} className="card-hover" style={{ background: 'linear-gradient(180deg, #121A2B 0%, #0E1422 100%)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div style={{ height: '260px', background: '#0B0F19', position: 'relative', overflow: 'hidden' }}>
                <img src={item.image} alt={item.brandName} className="img-zoom" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0E1422 0%, transparent 60%)' }} />
                <span className="font-ui" style={{ position: 'absolute', left: '12px', bottom: '12px', background: '#fff', color: '#0F172A', fontSize: '10px', fontWeight: 700, padding: '6px 12px', borderRadius: '8px' }}>{item.specTag}</span>
                <div className="font-ui" style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '999px', padding: '5px 10px', fontSize: '11px', fontWeight: 800, color: '#fff' }}>{item.price}</div>
              </div>
              <div style={{ padding: '18px 20px 0' }}>
                <p className="font-ui" style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.18em', color: '#67e8f9' }}>{item.miniTag}</p>
                <h3 className="font-display" style={{ fontSize: '17px', fontWeight: 600, color: '#fff', marginTop: '6px' }}>{item.brandName}</h3>
                <p className="font-caption" style={{ fontStyle: 'italic', fontSize: '12px', color: 'rgba(255,255,255,0.35)', marginTop: '6px' }}>-- {item.caption}</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px 0' }}>
                <span className="font-ui" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}><Shield size={11} color="#67e8f9"/> {item.parameter}</span>
                <span className="font-display" style={{ fontSize: '18px', fontWeight: 700, color: '#fff' }}>{item.price}</span>
              </div>
              <div style={{ padding: '16px 20px 20px' }}>
                <button onClick={()=>{ setSelectedProduct(item); setActiveGalleryIndex(0); }} className="font-ui" style={{ width: '100%', background: 'rgba(255,255,255,0.06)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px', fontWeight: 600, fontSize: '12px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                  <Eye size={14}/> Inspect Blueprint Matrix <ArrowUpRight size={14}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProduct && (
        <div onClick={()=>setSelectedProduct(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(16px)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div onClick={e=>e.stopPropagation()} style={{ background: 'linear-gradient(180deg, #111827 0%, #070A14 100%)', borderRadius: '24px', maxWidth: '980px', width: '100%', maxHeight: '90vh', overflow: 'hidden', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', border: '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
            <button onClick={()=>setSelectedProduct(null)} style={{ position: 'absolute', top: '16px', right: '16px', width: '36px', height: '36px', borderRadius: '999px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff', zIndex: 10 }}><X size={16}/></button>
            <div style={{ background: '#0B0F19', padding: '24px' }}>
              <div style={{ height: '400px', borderRadius: '16px', overflow: 'hidden', background: '#000', border: '1px solid rgba(255,255,255,0.06)', position: 'relative' }}>
                <img src={selectedProduct.gallery[activeGalleryIndex] || selectedProduct.image} alt={selectedProduct.brandName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span className="font-ui" style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: '11px', padding: '4px 10px', borderRadius: '999px' }}>{activeGalleryIndex+1} / {selectedProduct.gallery.length}</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px', overflowX: 'auto' }}>
                {selectedProduct.gallery.map((img,i)=>(
                  <button key={i} onClick={()=>setActiveGalleryIndex(i)} style={{ width: '72px', height: '72px', borderRadius: '12px', overflow: 'hidden', border: activeGalleryIndex===i ? '2px solid #67e8f9' : '1px solid rgba(255,255,255,0.1)', flexShrink: 0, cursor: 'pointer', opacity: activeGalleryIndex===i ? 1 : 0.5 }}>
                    <img src={img} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>
            <div style={{ padding: '32px', overflowY: 'auto' }}>
              <span className="font-ui" style={{ display: 'inline-flex', background: 'rgba(103,232,249,0.1)', border: '1px solid rgba(103,232,249,0.2)', color: '#a5f3fc', fontSize: '10px', fontWeight: 700, padding: '5px 10px', borderRadius: '999px' }}>{selectedProduct.miniTag}</span>
              <h2 className="font-display" style={{ fontSize: '30px', color: '#fff', marginTop: '14px' }}>{selectedProduct.brandName}</h2>
              <p className="font-caption" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', marginTop: '6px' }}>{selectedProduct.tagline}</p>
              <div className="font-display" style={{ fontSize: '30px', fontWeight: 700, color: '#fff', marginTop: '16px' }}>{selectedProduct.price}</div>
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />
              <p className="font-ui" style={{ fontSize: '13px', lineHeight: '24px', color: 'rgba(255,255,255,0.5)', marginTop: '10px' }}>{selectedProduct.description}</p>
              <ul style={{ marginTop: '12px', listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {selectedProduct.features.map((f,i)=>(<li key={i} className="font-ui" style={{ display: 'flex', gap: '8px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}><CheckCircle2 size={14} color="#67e8f9" style={{ marginTop: '2px' }}/> {f}</li>))}
              </ul>
              <button className="font-ui" style={{ marginTop: '28px', width: '100%', background: '#fff', color: '#000', borderRadius: '12px', padding: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Configure Ocular Prescription</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}