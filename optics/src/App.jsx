import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShieldCheck, Eye } from 'lucide-react';
import Home from './Components/Home';
import CatalogPage_Client from './Components/CatalogPage_Client';
import PrescriptionLab from './Components/PrescriptionLab';
import ClinicFinderPage from './Components/ClinicFinderPage';
import InvoicePage from './Components/InvoicePage';
import CardPage from './Components/CardPage';
import Navbar from './Components/Navbar'; // <-- CLEAN DARK NAVBAR
import AdminPanel from './Components/AdminPanel';

function GlobalLayout({ children }) {
  return (
    <div style={{ background: '#070A14', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        {children}
      </div>
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0B0F19', marginTop: '40px' }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital@1&family=DM+Sans:wght@400;500&family=Playfair+Display:wght@600&display=swap');
        `}</style>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: '1.5fr 0.8fr 0.8fr', gap: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
              <Eye size={20} /> NEXUS<span style={{ fontWeight: 400, opacity: 0.6 }}>OPTICS</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '12px', lineHeight: '22px', maxWidth: '320px', fontFamily: 'DM Sans, sans-serif' }}>
              Next-generation biometric ocular engineering frameworks. Clarity for a quiet mind.
            </p>
          </div>
          <div>
            <h5 style={{ color: '#fff', fontSize: '11px', letterSpacing: '0.15em', fontFamily: 'DM Sans, sans-serif', marginBottom: '12px' }}>INFRASTRUCTURE</h5>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginBottom: '6px' }}>Ocular Matrix Design</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>Photochromic Grids</p>
          </div>
          <div>
            <h5 style={{ color: '#fff', fontSize: '11px', letterSpacing: '0.15em', fontFamily: 'DM Sans, sans-serif', marginBottom: '12px' }}>COMPLIANCE</h5>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '999px', padding: '6px 12px', color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>
              <ShieldCheck size={14} /> FDA & CE Certified Optics
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', padding: '16px 24px', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '10px', letterSpacing: '0.1em', fontFamily: 'DM Sans, sans-serif' }}>
            © 2026 Nexus Optics Labs Inc. All engineering parameters reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <GlobalLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<CatalogPage_Client />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/lab" element={<PrescriptionLab />} />
          <Route path="/clinics" element={<ClinicFinderPage />} />
          <Route path="/invoice" element={<InvoicePage />} />
          <Route path="/about" element={<CardPage />} />
        </Routes>
      </GlobalLayout>
    </BrowserRouter>
  );
}