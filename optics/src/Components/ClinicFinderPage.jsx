import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Mail, Clock, Search, Plus, X, Globe, Sparkles, Navigation, Check, Eye, Building2, Timer } from 'lucide-react';

const initialBranches = [
  { id: 1, name: 'Shyambazar Main', style: 'classic', area: 'Shyambazar', address: '12A, Shyambazar 5-Point Crossing, Kolkata 700004', phone: '+91 33 2555 1111', email: 'shyambazar@nexusoptics.in', timing: '11:00 AM - 8:30 PM', open: true, lat: '22.601', lng: '88.374' },
  { id: 2, name: 'Hatibagan Hub', style: 'modern', area: 'Hatibagan', address: '88, Sri Aurobindo Sarani, Kolkata 700006', phone: '+91 33 2555 2222', email: 'hatibagan@nexusoptics.in', timing: '10:00 AM - 7:00 PM', open: true, lat: '22.595', lng: '88.371' },
  { id: 3, name: 'Behala Vision Center', style: 'bold', area: 'Behala', address: '45, Diamond Harbour Rd, Kolkata 700034', phone: '+91 33 2444 3333', email: 'behala@nexusoptics.in', timing: '9:30 AM - 8:00 PM', open: false, lat: '22.501', lng: '88.319' },
  { id: 4, name: 'Salt Lake Studio', style: 'italic', area: 'Salt Lake', address: 'Block CD, Sector 1, Salt Lake City, Kolkata 700064', phone: '+91 33 2333 4444', email: 'saltlake@nexusoptics.in', timing: '11:00 AM - 9:00 PM', open: true, lat: '22.585', lng: '88.409' },
];

export default function ClinicFinderPage() {
  const [branches, setBranches] = useState(initialBranches);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [hoverId, setHoverId] = useState(null);
  const [newBranch, setNewBranch] = useState({ name: '', area: '', address: '', phone: '', email: '', timing: '10:00 AM - 8:00 PM', style: 'modern' });
  const [addedToast, setAddedToast] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400;1,600&family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const handleAddBranch = (e) => {
    e.preventDefault();
    if (!newBranch.name || !newBranch.area || !newBranch.address) return;
    const id = branches.length + 1;
    setBranches(prev => [...prev, { id, ...newBranch, open: true, lat: '22.57', lng: '88.36' }]);
    setNewBranch({ name: '', area: '', address: '', phone: '', email: '', timing: '10:00 AM - 8:00 PM', style: 'modern' });
    setShowAddForm(false);
    setAddedToast(true);
    setTimeout(()=>setAddedToast(false), 2500);
  };

  const filtered = branches.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.area.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selected = branches.find(b=>b.id===selectedId) || branches[0];

  return (
    <div style={{ background: '#070A14', minHeight: '100vh', padding: '28px 24px' }}>
      <style>{`
        .font-display{font-family:'Playfair Display',serif}
        .font-caption{font-family:'Cormorant Garamond',serif}
        .font-ui{font-family:'DM Sans',sans-serif}
      `}</style>

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <div style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', background: 'rgba(103,232,249,0.08)', border: '1px solid rgba(103,232,249,0.15)', borderRadius: '999px', padding: '6px 14px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', color: '#a5f3fc' }} className="font-ui">
              <Building2 size={12} /> NEXUS STUDIOS NETWORK
            </div>
            <h1 className="font-display" style={{ fontSize: '38px', color: '#fff', fontWeight: 700, marginTop: '14px', lineHeight: 1 }}>
              Find your <span className="font-caption" style={{ fontStyle: 'italic', fontWeight: 400, color: '#94a3b8' }}>Clarity Studio.</span>
            </h1>
            <p className="font-ui" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '8px' }}>4 studios across Kolkata • Biometric fitting • Live status</p>
          </div>
          <button onClick={()=>setShowAddForm(!showAddForm)} className="font-ui" style={{ background: showAddForm ? 'rgba(255,255,255,0.06)' : '#fff', color: showAddForm ? '#fff' : '#000', border: showAddForm ? '1px solid rgba(255,255,255,0.1)' : 'none', borderRadius: '12px', padding: '12px 18px', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s' }}>
            {showAddForm ? <X size={14}/> : <Plus size={14}/>} {showAddForm ? 'Close' : 'Add Studio'}
          </button>
        </div>

        {/* Add Form - Dark Glass Modal */}
        {showAddForm && (
          <div style={{ background: 'linear-gradient(135deg, #151E30 0%, #0E1422 100%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '22px', marginBottom: '22px', boxShadow: '0 16px 40px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', gap: '12px' }} className="font-ui">
              {[
                { k: 'name', ph: 'Branch Name *' },
                { k: 'area', ph: 'Area *' },
                { k: 'address', ph: 'Full Address *' },
                { k: 'phone', ph: 'Phone' },
                { k: 'email', ph: 'Email' },
                { k: 'timing', ph: 'Timing e.g. 10 AM - 8 PM' }
              ].map(({k,ph})=>(
                <input key={k} value={newBranch[k]} onChange={e=>setNewBranch(p=>({...p, [k]: e.target.value}))} placeholder={ph} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} />
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px', gap: '10px' }}>
              <button onClick={()=>setShowAddForm(false)} className="font-ui" style={{ background: 'transparent', color: 'rgba(255,255,255,0.4)', border: 'none', padding: '10px 16px', fontSize: '12px', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleAddBranch} className="font-ui" style={{ background: '#fff', color: '#000', border: 'none', borderRadius: '10px', padding: '10px 18px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }}>Save Studio</button>
            </div>
          </div>
        )}

        {/* Search + Live Counter */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
            <input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Search Shyambazar, Salt Lake, Behala..." className="font-ui" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '13px 14px 13px 38px', color: '#e2e8f0', fontSize: '13px', outline: 'none' }} />
          </div>
          <div className="font-ui" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '999px', padding: '10px 16px', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
            {filtered.length} studios
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '20px', alignItems: 'start' }}>
          {/* Left List - Creative Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map(b => {
              const isSel = selectedId===b.id;
              const isHover = hoverId===b.id;
              return (
                <div
                  key={b.id}
                  onClick={()=>setSelectedId(b.id)}
                  onMouseEnter={()=>setHoverId(b.id)}
                  onMouseLeave={()=>setHoverId(null)}
                  style={{
                    background: isSel ? 'linear-gradient(135deg, #1C2742 0%, #121A2B 100%)' : 'rgba(255,255,255,0.02)',
                    border: isSel ? '1px solid rgba(103,232,249,0.22)' : '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px',
                    padding: '16px',
                    cursor: 'pointer',
                    transform: isHover && !isSel ? 'translateY(-1px)' : 'translateY(0)',
                    boxShadow: isSel ? '0 8px 24px rgba(0,0,0,0.25), 0 0 16px rgba(103,232,249,0.08)' : 'none',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 className={b.style==='italic' ? 'font-caption' : 'font-display'} style={{ 
                      fontSize: b.style==='bold' ? '16px' : b.style==='italic' ? '19px' : '15px',
                      fontWeight: b.style==='bold' ? 800 : 600,
                      fontStyle: b.style==='italic' ? 'italic' : 'normal',
                      color: isSel ? '#fff' : 'rgba(255,255,255,0.85)',
                      letterSpacing: b.style==='classic' ? '0.04em' : '0'
                    }}>
                      {b.name}
                    </h3>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '999px', background: b.open ? '#22c55e' : '#64748b', boxShadow: b.open ? '0 0 8px rgba(34,197,94,0.5)' : 'none' }} />
                      <span className="font-ui" style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: b.open ? '#4ade80' : 'rgba(255,255,255,0.3)', background: b.open ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${b.open ? 'rgba(34,197,94,0.18)' : 'rgba(255,255,255,0.06)'}`, borderRadius: '999px', padding: '3px 8px' }}>
                        {b.open ? 'OPEN' : 'CLOSED'}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'inline-flex', marginTop: '8px', background: isSel ? 'rgba(103,232,249,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${isSel ? 'rgba(103,232,249,0.18)' : 'rgba(255,255,255,0.06)'}`, borderRadius: '999px', padding: '4px 10px', fontSize: '10px', fontWeight: 600, color: isSel ? '#67e8f9' : 'rgba(255,255,255,0.4)' }} className="font-ui">
                    {b.area} • {b.timing}
                  </div>
                  <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }} className="font-ui">
                    <div style={{ display: 'flex', gap: '8px', fontSize: '11px', color: 'rgba(255,255,255,0.45)' }}><MapPin size={12} style={{ marginTop: '2px', color: 'rgba(255,255,255,0.25)' }} /> <span style={{ lineHeight: '16px' }}>{b.address}</span></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detail + Interactive Map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'sticky', top: '20px' }}>
            {/* Map Visual - Dark Interactive */}
            <div style={{ background: 'linear-gradient(180deg, #121A2B 0%, #0B0F19 100%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', overflow: 'hidden', height: '300px', position: 'relative' }}>
              {/* Fake map grid */}
              <div style={{ position: 'absolute', inset: 0, background: `
                linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
              `, backgroundSize: '28px 28px' }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* Pins */}
                {branches.map(br => {
                  const isSel = br.id===selectedId;
                  return (
                    <div key={br.id} onClick={()=>setSelectedId(br.id)} style={{
                      position: 'absolute',
                      left: `${20 + (br.id*15)}%`,
                      top: `${30 + (br.id*12)}%`,
                      width: isSel ? '44px' : '28px',
                      height: isSel ? '44px' : '28px',
                      borderRadius: '999px',
                      background: isSel ? '#fff' : 'rgba(255,255,255,0.08)',
                      border: isSel ? '2px solid rgba(103,232,249,0.4)' : '1px solid rgba(255,255,255,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: isSel ? '0 0 24px rgba(103,232,249,0.4), 0 8px 20px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.2)',
                      transform: isSel ? 'scale(1.1)' : 'scale(1)',
                      transition: 'all 0.3s ease',
                      zIndex: isSel ? 2 : 1
                    }}>
                      <MapPin size={isSel ? 18 : 12} color={isSel ? '#000' : 'rgba(255,255,255,0.6)'} />
                    </div>
                  );
                })}
              </div>
              <div style={{ position: 'absolute', bottom: '12px', left: '12px', right: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="font-ui" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '8px 12px', fontSize: '10px', color: 'rgba(255,255,255,0.6)', display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <Globe size={12} color="#67e8f9" /> Kolkata • 4 Studios Live
                </div>
                <div className="font-ui" style={{ background: '#fff', borderRadius: '10px', padding: '8px 12px', fontSize: '11px', fontWeight: 700, color: '#000', display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <Navigation size={12} /> {selected.area}
                </div>
              </div>
            </div>

            {/* Selected Detail Card */}
            <div style={{ background: 'linear-gradient(135deg, #151E30 0%, #0E1422 100%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '22px', boxShadow: '0 16px 40px rgba(0,0,0,0.3)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 className="font-display" style={{ fontSize: '20px', color: '#fff', fontWeight: 700 }}>{selected.name}</h3>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px', alignItems: 'center' }}>
                    <span className="font-ui" style={{ fontSize: '11px', background: 'rgba(103,232,249,0.1)', border: '1px solid rgba(103,232,249,0.18)', color: '#67e8f9', borderRadius: '999px', padding: '4px 10px', fontWeight: 600 }}>{selected.area}</span>
                    <span className="font-ui" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', display: 'flex', gap: '4px', alignItems: 'center' }}><Timer size={10} /> {selected.timing}</span>
                  </div>
                </div>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <Building2 size={18} />
                </div>
              </div>

              <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { icon: MapPin, label: selected.address, href: null },
                  { icon: Phone, label: selected.phone, href: `tel:${selected.phone}` },
                  { icon: Mail, label: selected.email, href: `mailto:${selected.email}` },
                  { icon: Clock, label: selected.timing, href: null }
                ].map(({icon: Icon, label, href}, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={12} color="rgba(255,255,255,0.5)" />
                    </div>
                    {href ? <a href={href} className="font-ui" style={{ fontSize: '12px', color: '#cbd5e1', textDecoration: 'none', lineHeight: '18px', marginTop: '4px' }}>{label}</a> : <span className="font-ui" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', lineHeight: '18px', marginTop: '4px' }}>{label}</span>}
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '20px' }}>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.address)}`} target="_blank" rel="noreferrer" className="font-ui" style={{ background: '#fff', color: '#000', borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 700, textAlign: 'center', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Navigation size={14} /> Get Directions
                </a>
                <a href={`mailto:${selected.email}`} className="font-ui" style={{ background: 'rgba(255,255,255,0.06)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '12px', fontSize: '12px', fontWeight: 600, textAlign: 'center', textDecoration: 'none' }}>
                  Email Us
                </a>
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
              {[
                { k: 'Open Studios', v: `${branches.filter(b=>b.open).length}/4` },
                { k: 'Avg. Rating', v: '4.8 ★' },
                { k: 'Fittings Today', v: '27' }
              ].map(({k,v})=>(
                <div key={k} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                  <div className="font-display" style={{ fontSize: '16px', color: '#fff', fontWeight: 700 }}>{v}</div>
                  <div className="font-ui" style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', marginTop: '2px', letterSpacing: '0.08em' }}>{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Toast */}
        {addedToast && (
          <div style={{ position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)', background: '#fff', color: '#000', borderRadius: '999px', padding: '10px 18px', fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)', zIndex: 50 }} className="font-ui">
            <Check size={14} color="#22c55e" /> Studio added successfully
          </div>
        )}
      </div>
    </div>
  );
}