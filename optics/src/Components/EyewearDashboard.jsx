import React, { useState } from 'react';
import { Shield, X, CheckCircle, Info, Sparkles } from 'lucide-react';
import './EyewearDashboard.css';

// Direct asset imports for Vite compilation optimization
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
import tom_4 from '../assets/tom_4.jpg';
import tom_2 from '../assets/tom_2.jpg';
import tom_3 from '../assets/tom_3.jpg';
import miu from '../assets/miu.jpg';
import miu_2 from '../assets/miu_2.jpg';
import miu_3 from '../assets/miu_3.jpg';
import miu_4 from '../assets/miu_4.jpg';

// Structured dataset enhanced with 12 global eyewear and lens brands
const BRAND_CATALOG = [
  {
    id: 'essilor',
    brandName: 'Essilor Crizal Sapphire',
    image: essilor,
    gallery: [essilor,essilor_ad , essilor_ad_2], 
    specTag: 'G-15 Polarised Core',
    miniTag: 'Oval & Square Fit',
    parameter: '1.61 Core Index',
    price: '$149',
    tagline: 'Defy glare. Capture clarity.',
    description: 'Engineered with cutting-edge anti-reflective tech, Crizal Sapphire HR lenses offer unmatched durability against scratches and smudges, delivering invisible protection for pristine everyday vision.',
    features: ['360° Multi-Angular Technology', 'High Scratch Resistance', 'Advanced UV E-SPF Protection']
  },
  {
    id: 'zeiss',
    brandName: 'Carl Zeiss SmartLife',
    image: zeiss_2,
    gallery: [zeiss_2,zeiss_ad_2, zeiss],
    specTag: 'Age-Adaptive Light Shield',
    miniTag: 'Round & Heart Fit',
    parameter: '1.61 Core Index',
    price: '$320',
    tagline: 'Precision for the connected eye.',
    description: 'Specially optimized for today’s dynamic lifestyle. These lenses adapt seamlessly to fast focus shifts between digital screens and the physical environment, reducing eye strain globally.',
    features: ['Zeiss SmartView Design Matrix', 'Optimized for Digital Fatigue', 'Age-Informed Pupil Adaptation']
  },
  {
    id: 'seiko',
    brandName: 'Seiko Vision Elite',
    image: seiko,
    gallery: [seiko, seiko_2, seiko_ad],
    specTag: 'Shatterproof Polycarbonate',
    miniTag: 'Square & Oval Fit',
    parameter: '1.67 High Index',
    price: '$275',
    tagline: 'Ultra-thin profiles. Absolute resilience.',
    description: 'Crafted for those requiring premium optics combined with robust materials. Exceptionally lightweight profiles paired with extreme impact resistance make these frames ideal for active lifestyles.',
    features: ['Aspheric Structural Mapping', 'High-Index Lightweight Profile', 'Shatterproof Ballistic Defense']
  },
  {
    id: 'acuvue',
    brandName: 'Acuvue Oasys Max',
    image: acuvue,
    gallery: [acuvue, john_ad, lens],
    specTag: 'Moisture-Lock Technology',
    miniTag: 'Daily Disposable',
    parameter: 'UV Blocking Core',
    price: '$85',
    tagline: 'Uncompromising comfort from dawn to dusk.',
    description: 'Infused with advanced TearStable tech to lock in moisture across long hours of screen exposure. Features a high-class blue-violet light filter designed strictly for ultimate modern ocular relief.',
    features: ['TearStable Hydration Grid', 'OptiBlue Light Filtering', 'Class 1 Absolute UV Shield']
  },
  {
    id: 'bausch-lomb',
    brandName: 'Bausch + Lomb Ultra',
    image: lomb,
    gallery: [lomb_ad_2, lomb_3],
    specTag: 'Ultra HD Optics System',
    miniTag: 'Monthly Premium Silicone',
    parameter: 'High-Oxygen Core',
    price: '$195',
    tagline: 'High-definition viewing. Breathable comfort.',
    description: 'Designed featuring MoistureSeal engineering to preserve 95% of core lens moisture for a full 16 hours. Perfect structural alignment prevents optical aberrations even in dim environment settings.',
    features: ['MoistureSeal 16-Hour Reservoir', 'Aspheric High-Definition Optics', 'Hyper-Breathable Silicone Matrix']
  },
  {
    id: 'hoya',
    brandName: 'Hoya MiYOSMART',
    image: hoya, // Reusing imported elements as placeholder assets
    gallery: [hoya_3, hoya_2, hoya_4],
    specTag: 'D.I.M.S. Technology Focus',
    miniTag: 'Kids & Teens Optimal Fit',
    parameter: '1.59 Impact Resistant',
    price: '$250',
    tagline: 'Deflowering myopia progression safely.',
    description: 'An innovative, award-winning treatment solution featuring Defocus Incorporated Multiple Segments. Proven to safely curb eye elongation while delivering perfectly crisp peripheral focus structural metrics.',
    features: ['D.I.M.S. Defocus Ring Structure', 'Clinically Proven Myopia Control', 'Highly Shock-Absorbent Body']
  },
  {
    id: 'rodenstock',
    brandName: 'Rodenstock Biometric Intelligence',
    image: roden_4,
    gallery: [roden_3, roden, roden_2],
    specTag: 'B.I.G. EXACT Premium Cut',
    miniTag: 'All Frame Profiles Adaptive',
    parameter: '1.67 Personalized Index',
    price: '$410',
    tagline: 'Tailored strictly to your exact biometrics.',
    description: 'Utilizing thousands of data points from the DNEye scanner, these progressive lenses establish an entirely individualized biometric eye model, resulting in sharper focus parameters across every visual angle.',
    features: ['Biometric Intelligent Glasses Optimization', 'Ultra-Wide Progressive Zones', 'Superior Low-Light High Contrast']
  },
  {
    id: 'tom-ford-ft5294',
    brandName: 'Tom Ford Luxury Eyewear',
    image: tom_2,
    gallery: [tom, tom_3,],
    specTag: 'Iconic T-Bar Italian Acetate',
    miniTag: 'Havana Tortoiseshell Vintage Silhouette',
    parameter: 'Prescription Eligible Round Frame',
    price: '$199',
    tagline: 'Seductive Italian craftsmanship, timeless style.',
    description: 'A masterpiece of masculine elegance and vintage aesthetic. Showcases the signature gold-tone "T" logo along the temples, making it one of the most photographed luxury eyeglass profiles in the fashion world.',
    features: [
      'Premium Italian Handcrafted Acetate',
      'Iconic Gold-Tone Temple T-Bar',
      'Pre-Fitted Clear Optical Demo Lenses'
    ]
  },
  {
    id: 'miu-miu-mu04uv',
    brandName: 'Miu Miu Logo Lettering Series',
    image: miu_4,
    gallery: [ miu_3, miu_2, miu],
    specTag: 'Glamorous Vertical Metal Accent',
    miniTag: 'High-Fashion Square Geometric Fit',
    parameter: 'All-Prescription Compatible Full Rim',
    price: '$275',
    tagline: 'Pushing the boundaries of bold creativity.',
    description: 'Designed for high-end optical portfolios, this structure transforms a technical hinge into a glamorous fashion statement. Features bold vertical gold-metal branding that stands out beautifully in marketing photography.',
    features: [
      'Bold Thick-Profile Sculpted Acetate',
      'Integrated Gold-Tone Metal Hinge Logo',
      'Versatile Square Face-Chiseling Shape'
    ]
  },
  {
    id: 'alcon',
    brandName: 'Alcon Dailies Total1',
    image: alcon,
    gallery: [alcon_2, alcon_3, alcon_4],
    specTag: 'Water Gradient Core System',
    miniTag: 'Daily Premium Single-Use',
    parameter: 'Smudge-Resistant Hydrogel',
    price: '$95',
    tagline: 'A cushion of moisture you can’t feel.',
    description: 'Featuring a revolutionary water-gradient composition transitioning from 33% core hydration to nearly 100% outer surface water content. Unmatched breathability prevents irritation indefinitely.',
    features: ['Water Gradient Technology', 'Maximum Oxygen Permeability', 'Ultra-Smooth Frictionless Surface']
  },
];

export default function EyewearDashboard() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const openBlueprint = (product) => {
    setSelectedProduct(product);
    setActiveGalleryIndex(0);
  };

  return (
    <main className="dashboard-grid-section">
      <div className="dashboard-header-block">
        <span className="section-mini-ticker">Premium Catalog Matrix</span>
        <h2 className="dashboard-main-heading">The Framing Blueprint Grid</h2>
      </div>

      <div className="showroom-cards-grid">
        {BRAND_CATALOG.map((item) => (
          <div key={item.id} className="showroom-item-card light">
            <div className="card-image-viewport">
              <img src={item.image} alt={item.brandName} className="viewport-product-img" />
              <span className="viewport-spec-tag">{item.specTag}</span>
            </div>
            
            <div className="card-context-details">
              <span className="card-mini-tag">{item.miniTag}</span>
              <h3 className="card-product-title">{item.brandName}</h3>
            </div>
            
            <div className="card-pricing-row">
              <div className="row-parameter">
                <Shield size={12} className="shield-icon" /> 
                <span>{item.parameter}</span>
              </div>
              <span className="row-price-display">{item.price}</span>
            </div>
            
            <button className="card-inspect-trigger-btn" onClick={() => openBlueprint(item)}>
              Inspect Blueprint Matrix
            </button>
          </div>
        ))}
      </div>

      {/* OVERLAY MODAL SPECIFICATION SYSTEM (FIXED & PROTECTED) */}
      {selectedProduct && (
        <div className="blueprint-modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="blueprint-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>
              <X size={20} />
            </button>
            <div className="blueprint-modal-layout">
              
              {/* Left Column: Safely reads gallery arrays */}
              <div className="modal-gallery-pane">
                <div className="main-display-viewport">
                  <img 
                    src={selectedProduct?.gallery?.[activeGalleryIndex] || selectedProduct?.image} 
                    alt={`${selectedProduct?.brandName} view`} 
                    className="gallery-prime-img"
                  />
                  {selectedProduct?.gallery?.length > 0 && (
                    <span className="gallery-counter-badge">
                      {activeGalleryIndex + 1} / {selectedProduct.gallery.length}
                    </span>
                  )}
                </div>
                <div className="gallery-thumbnails-strip">
                  {(selectedProduct?.gallery || []).map((imgUrl, index) => (
                    <button
                      key={index}
                      className={`thumb-trigger-wrapper ${activeGalleryIndex === index ? 'active' : ''}`}
                      onClick={() => setActiveGalleryIndex(index)}
                    >
                      <img src={imgUrl} alt="Frame perspective" className="thumb-img" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Specifications mapping */}
              <div className="modal-specification-pane">
                <div className="pane-header">
                  <span className="pane-mini-badge">
                    <Sparkles size={10} style={{ marginRight: '4px' }} />
                    {selectedProduct?.miniTag}
                  </span>
                  <h2 className="pane-title">{selectedProduct?.brandName}</h2>
                  <p className="pane-tagline">"{selectedProduct?.tagline || 'Premium Quality Frame'}"</p>
                  <div className="pane-price-tag">{selectedProduct?.price}</div>
                </div>
                <div className="pane-divider" />
                <div className="pane-body">
                  <h4 className="section-sublabel">Creative Spec Analysis</h4>
                  <p className="creative-description-text">
                    {selectedProduct?.description || 'No additional description layout metrics available.'}
                  </p>
                  
                  <h4 className="section-sublabel" style={{ marginTop: '20px' }}>
                    Core Blueprint Infrastructure
                  </h4>
                  <ul className="technical-features-list">
                    {(selectedProduct?.features || []).map((feature, i) => (
                      <li key={i} className="feature-item">
                        <CheckCircle size={14} className="check-icon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    <li className="feature-item global-spec">
                      <Info size={14} className="info-icon" />
                      <span>Optical Index Standard: <strong>{selectedProduct?.parameter}</strong></span>
                    </li>
                  </ul>
                </div>
                <div className="pane-action-footer">
                  <button className="procure-action-btn">Configure Ocular Prescription</button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </main>
  );
}

