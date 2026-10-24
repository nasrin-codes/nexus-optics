import { useState } from 'react';
import { Eye, Building2, BookOpen, Clock, Printer, Globe, Share2, Calendar, CheckCircle2 } from 'lucide-react';
import './CardPage.css';

const STORE_NAME = 'Nexus Optics';

const branchNetwork = [
  {
    id: 1,
    name: 'Shyambazar Main HQ',
    address: '12, Bhupendra Bose Avenue, Kolkata - 700004',
    phone: '+91 33 2555 1111',
    hours: 'Open 11:00 AM — 8:30 PM',
    doctor: 'Dr. A. K. Bose, M.Optom, FAAO',
    specialty: 'Chief Refractive Specialist'
  },
  {
    id: 2,
    name: 'Hatibagan Hub',
    address: '88, Sri Aurobindo Sarani, Kolkata - 700004',
    phone: '+91 33 2555 2222',
    hours: 'Open 10:00 AM — 7:00 PM',
    doctor: 'Dr. S. M. Mukherjee, B.Optom',
    specialty: 'Senior Clinical Optometrist'
  },
  {
    id: 3,
    name: 'Behala Vision Center',
    address: '45, Diamond Harbour Road, Kolkata - 700034',
    phone: '+91 33 2444 3333',
    hours: 'Open 9:30 AM — 8:00 PM',
    doctor: 'Dr. A. K. Bose, M.Optom',
    specialty: 'Pediatric Vision Consultant'
  },
  {
    id: 4,
    name: 'Salt Lake Studio',
    address: 'Block CD, Sector 1, Kolkata - 700064',
    phone: '+91 33 2333 4444',
    hours: 'Open 11:00 AM — 9:00 PM',
    doctor: 'Dr. M. Sen, FAAO',
    specialty: 'Contact Lens & Cornea Specialist'
  }
];

export default function CardPage() {
  const [activeBranch, setActiveBranch] = useState(branchNetwork);
  const [bookingStatus, setBookingStatus] = useState(false);

  const handlePrintCard = () => {
    window.print();
  };

  const handleBookAppointment = () => {
    setBookingStatus(true);
    setTimeout(() => setBookingStatus(false), 4000);
  };

  return (
    <div className="sleek-vc-wrapper">
      
      {/* Top Action Panel */}
      <div className="no-print-action" style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginBottom: '25px' }}>
        <button onClick={handlePrintCard} className="sleek-action-btn secondary-btn">
          <Printer size={15} /> Save Card PDF
        </button>
        <button onClick={handleBookAppointment} className="sleek-action-btn primary-btn">
          <Calendar size={15} /> Book Eye Exam
        </button>
      </div>

      {bookingStatus && (
        <div className="no-print-action booking-alert">
          <CheckCircle2 size={16} /> Appointment request initialized for {activeBranch.name}. We will call you to confirm!
        </div>
      )}

      {/* STREAMLINED DIGITAL BUSINESS CARD */}
      <div className="sleek-vc-card-container">
        <div className="sleek-card-watermark">
          <Eye size={180} strokeWidth={1} />
        </div>

        <div className="sleek-card-header">
          <div className="sleek-card-brand">
            <Eye size={26} className="sleek-brand-icon" />
            <h1 className="sleek-store-title">NEXUS<span className="alt-blue">OPTICS</span></h1>
          </div>
          <span className="card-branch-tag">
            {activeBranch.name}
          </span>
        </div>

        <div className="sleek-card-core-info">
          <h3>{activeBranch.doctor}</h3>
          <p className="card-specialty">{activeBranch.specialty}</p>
          <p className="card-detail-text">📍 {activeBranch.address}</p>
          <p className="card-detail-text">📞 {activeBranch.phone}</p>
        </div>

        <div className="sleek-card-social-footer">
          <span className="footer-meta-item">
            <Share2 size={12} color="#2563eb" /> @NexusOptics
          </span>
          <span className="footer-meta-item">
            <Globe size={12} color="#2563eb" /> <a href="https://nexusoptics.in" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>nexusoptics.in</a>
          </span>
        </div>
      </div>

      {/* WEB VIEW ONLY SECTIONS */}
      <div className="no-print-section">
        <section className="sleek-info-section story-box">
          <div className="sleek-section-title-row">
            <BookOpen size={18} color="#0f172a" /> 
            <h2>Our Story of Precision</h2>
          </div>
          <p className="sleek-section-paragraph">
            For over 15 years, <strong>{STORE_NAME}</strong> has provided medical-grade refractive analysis merged with high-end designer eyewear. Select any studio hub below to dynamically load its details onto the clean business card view above.
          </p>
        </section>

        <section className="sleek-info-section">
          <div className="sleek-section-title-row">
            <Building2 size={18} color="#0f172a" /> 
            <h2>Select Studio Location</h2>
          </div>
          <div className="sleek-branches-grid">
            {branchNetwork.map((branch) => (
              <div 
                key={branch.id} 
                onClick={() => setActiveBranch(branch)}
                className={`sleek-branch-card ${activeBranch.id === branch.id ? 'active-branch' : ''}`}
              >
                <h4>{branch.name}</h4>
                <p className="branch-doc-text">👤 {branch.doctor}</p>
                <p className="branch-time-text"><Clock size={10} /> {branch.hours}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

    </div>
  );
}