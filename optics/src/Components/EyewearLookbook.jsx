import React, { useState, useEffect } from 'react';
import { Compass, ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import './EyewearLookbook.css';

const COLLECTIONS = [
  { id: 101, type: "Mediterranean", season: "UV-400 Sun Protection", title: "Aero Titanium Pro", description: "Inspired by deep Amalfi blues and golden coastal hours. Precision engineered from zero-gravity aerospace grade titanium with 24k polished gold surface accents.", image: "https://unsplash.com" },
  { id: 102, type: "Nordic Lab", season: "Blue-Light Block Shield", title: "Cyber Acetate Max", description: "A tailored frame crafted for digital nomads. Features Reykjavík Ice crystal-clear hand-finished polymers paired with state-of-the-art anti-reflective glass lenses.", image: "https://unsplash.com" },
  { id: 103, type: "Volcanic Noir", season: "Polarised Core", title: "Onyx Eclipse Prime", description: "Symmetry meets structural shadow. Sculpted from premium matte obsidian compounds to provide deep polarization filters during peak high-exposure daytime hours.", image: "https://unsplash.com" }
];

export default function EyewearLookbook({ onNavigate, darkMode }) {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % COLLECTIONS.length);
  const prev = () => setIndex((i) => (i - 1 + COLLECTIONS.length) % COLLECTIONS.length);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, []);

  const cur = COLLECTIONS[index];

  return (
    <div className="lookbook-wrapper">
      <div className={`lookbook-card ${darkMode ? 'dark-bg' : 'light-bg'}`}>
        
        {/* Left Column Text Deck */}
        <div className="lookbook-left-deck">
          <div className="lookbook-meta-header" key={`meta-${index}`}>
            <span className="lookbook-tag-badge">👓 {cur.type}</span>
            <div className="lookbook-season-text">
              <Compass className="spinning-compass" />
              <span>{cur.season}</span>
            </div>
          </div>

          <div className="lookbook-story-block" key={`text-${index}`}>
            <h2 className="lookbook-main-title">{cur.title}</h2>
            <p className="lookbook-main-desc">{cur.description}</p>
            <button onClick={() => onNavigate?.('matrix')} className="lookbook-action-btn">
              <span>Acquire Precision Look</span>
              <ArrowRight className="btn-arrow" />
            </button>
          </div>
          
          <div className="lookbook-footer-nav">
            <div className="lookbook-indexer"><span>0{index + 1}</span> of {COLLECTIONS.length}</div>
            <div className="lookbook-controls">
              <button onClick={prev} className="lb-arrow-btn"><ChevronLeft size={14} /></button>
              <button onClick={next} className="lb-arrow-btn"><ChevronRight size={14} /></button>
            </div>
          </div>
        </div>

        {/* Right Panoramic Visual Screen */}
        <div className="lookbook-right-viewport">
          {COLLECTIONS.map((slide, idx) => (
            <div key={slide.id} className={`lookbook-slide-layer ${idx === index ? 'active' : ''}`}>
              <img src={slide.image} alt="" className="lookbook-scenic-img" />
              <div className="lookbook-shadow-mask" />
            </div>
          ))}

          {/* Bottom Right Progress Track Handle */}
          <div className="lookbook-dot-track">
            {COLLECTIONS.map((_, idx) => (
              <button key={idx} onClick={() => setIndex(idx)} className={`track-dot ${idx === index ? 'active' : ''}`} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}