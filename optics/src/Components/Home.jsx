import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles, Shield, Eye, ChevronLeft, ChevronRight, ScanEye, Focus } from 'lucide-react';
import essilor from '../assets/essilor.jpg';
import zeiss from '../assets/zeiss_2.jpg';
import lens from '../assets/lens.jpg';

const slides = [
  { brand: 'ESSILOR CRIZAL SAPPHIRE', title: 'Defy Glare. Capture Clarity.', desc: 'Advanced anti-reflective technology for comfortable, clear vision.', image: essilor },
  { brand: 'MIU MIU GEOMETRIC', title: 'Fashion Meets Focus.', desc: 'Contemporary eyewear designed to complement your personal style.', image: zeiss },
  { brand: 'ACUVUE VITA LENS', title: 'See Beyond Ordinary.', desc: 'Discover optical solutions designed around your visual needs.', image: lens },
];

const pillars = [
  { icon: Eye, label: '01 / PERSONALIZED PRECISION', title: 'Personalized Optical Fit', desc: 'Explore eyewear and lens configurations tailored to your prescription, frame dimensions, and lifestyle.' },
  { icon: Focus, label: '02 / LENS TECHNOLOGY', title: 'Optical Quality & Care', desc: 'Discover lens materials, coatings, and finishing options for everyday visual comfort.' },
  { icon: Shield, label: '03 / QUALITY ASSURANCE', title: 'Ophthalmic Standards', desc: 'Precision-focused lens verification and quality processes help support accurate prescriptions.' },
];

const classicCaptions = ["See Clearly. Live Beautifully.", "Frames That Speak Before You Do.", "Crafted for Vision. Designed for Legacy.", "Clarity is the Ultimate Luxury."];

export default function Home() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    const t = setInterval(() => setCurrent(n => (n+1)%slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ background: '#070A14', minHeight: '100vh', color: '#FFFFFF', fontFamily: 'DM Sans, sans-serif' }}>
      <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
      
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '40px 32px' }}>
        
        {/* Marquee */}
        <div style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)', borderRadius: '999px', padding: '10px 0', overflow: 'hidden', marginBottom: '40px' }}>
          <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 28s linear infinite', whiteSpace: 'nowrap' }}>
            {[...classicCaptions, ...classicCaptions].map((c,i) => (
              <span key={i} style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', margin: '0 32px', color: '#cbd5e1', fontSize: '13px', letterSpacing: '0.18em' }}>{c} <span style={{ color: 'rgba(103,232,249,0.4)', margin: '0 32px' }}>—</span></span>
            ))}
          </div>
        </div>

        {/* HERO */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 420px', gap: '48px', alignItems: 'start', marginBottom: '80px' }}>
          {/* LEFT */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(103,232,249,0.2)', background: 'rgba(103,232,249,0.1)', borderRadius: '999px', padding: '8px 16px', fontSize: '10px', letterSpacing: '0.2em', color: '#a5f3fc', fontWeight: 600 }}><Sparkles size={14}/> THE ART OF SEEING</div>
            <p style={{ marginTop: '16px', fontSize: '11px', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)' }}>DISCOVER A CLEARER PERSPECTIVE</p>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '72px', lineHeight: '0.95', marginTop: '16px', color: '#fff' }}>
              Clarity for a<br />
              <span style={{ fontStyle: 'italic', background: 'linear-gradient(to right, #a5f3fc, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Quiet Mind.</span>
            </h1>
            <p style={{ marginTop: '24px', maxWidth: '520px', fontSize: '15px', lineHeight: '32px', color: '#94a3b8' }}>
              Where <span style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#fff', fontSize: '18px' }}>optical precision</span> meets thoughtful design. Find eyewear that brings your world into sharper focus.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
              <button onClick={()=>navigate('/catalog')} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', color: '#000', padding: '16px 28px', borderRadius: '12px', fontWeight: 600, fontSize: '14px', border: 'none', cursor: 'pointer' }}>Explore Eyewear <ArrowRight size={16}/></button>
              <button onClick={()=>navigate('/lab')} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: 'rgba(255,255,255,0.7)', padding: '16px 24px', borderRadius: '12px', fontSize: '12px', letterSpacing: '0.1em', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer' }}><ScanEye size={16} color="#67e8f9"/> EXPLORE LENS LAB</button>
            </div>
          </div>

          {/* RIGHT CAROUSEL - 420x560 CLASSIC NEAT */}
          <div style={{ width: '420px', height: '560px', borderRadius: '28px', border: '1px solid rgba(255,255,255,0.1)', background: '#101727', overflow: 'hidden', position: 'relative', boxShadow: '0 30px 80px rgba(0,0,0,0.7)' }}>
            {slides.map((s,i)=>(
              <div key={s.brand} style={{ position: 'absolute', inset: 0, opacity: i===current?1:0, transform: i===current?'translateX(0)':'translateX(32px)', transition: 'all 0.7s ease', pointerEvents: i===current?'auto':'none' }}>
                <img src={s.image} alt={s.brand} style={{ height: '62%', width: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '30%', left:0, right:0, bottom:0, background: 'linear-gradient(to top, #101727, rgba(16,23,39,0.9), transparent)' }} />
                <div style={{ position: 'absolute', bottom: 0, padding: '28px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{ height: '1px', width: '24px', background: 'rgba(103,232,249,0.6)' }} />
                    <p style={{ fontSize: '9px', letterSpacing: '0.22em', color: 'rgba(165,243,252,0.8)' }}>{s.brand}</p>
                  </div>
                  <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', lineHeight: '1.15', color: '#fff', marginBottom: '8px' }}>{s.title}</h2>
                  <p style={{ fontSize: '12.5px', lineHeight: '24px', color: 'rgba(255,255,255,0.6)' }}>{s.desc}</p>
                  <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', marginTop: '12px', fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>— {classicCaptions[i]}</p>
                </div>
              </div>
            ))}
            <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '10px', padding: '4px 12px', borderRadius: '999px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', color: 'rgba(255,255,255,0.6)' }}>0{current+1} / 0{slides.length}</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={()=>setCurrent((n)=>(n-1+slides.length)%slides.length)} style={{ width: '32px', height: '32px', borderRadius: '999px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevronLeft size={14}/></button>
                <button onClick={()=>setCurrent((n)=>(n+1)%slides.length)} style={{ width: '32px', height: '32px', borderRadius: '999px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevronRight size={14}/></button>
              </div>
            </div>
          </div>
        </div>

        {/* PHILOSOPHY - FIXED VISIBLE */}
        <div>
          <p style={{ fontSize: '10px', letterSpacing: '0.28em', color: '#67e8f9', marginBottom: '12px' }}>OUR PHILOSOPHY</p>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '36px', color: '#fff', marginBottom: '32px' }}>The Science of <span style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: 'rgba(255,255,255,0.5)' }}>Seeing Better.</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {pillars.map(({icon:Icon,title,desc,label})=>(
              <div key={title} style={{ borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)', padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                  <div style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#67e8f9' }}><Icon size={20}/></div>
                  <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)' }}>{label.split(' / ')[0]}</span>
                </div>
                <p style={{ fontSize: '9px', letterSpacing: '0.2em', color: '#67e8f9', marginBottom: '8px' }}>{label.split(' / ')[1]}</p>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', color: '#fff', marginBottom: '12px' }}>{title}</h3>
                <p style={{ fontSize: '13px', lineHeight: '28px', color: 'rgba(255,255,255,0.5)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}