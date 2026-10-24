// import React, { useState, useRef } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { Search } from 'lucide-react';

// const links = [
//   { label: 'Home', path: '/' },
//   { label: 'Lens Matrix', path: '/catalog' },
//   { label: 'Prescription Lab', path: '/lab' },
//   { label: 'Clinic Finder', path: '/clinics' },
//   { label: 'Invoice', path: '/invoice' },
//   { label: 'Our Story', path: '/about' },
// ];

// function PremiumNEyeLogo() {
//   const [hover, setHover] = useState(false);
//   const [blink, setBlink] = useState(false);
//   const [mouse, setMouse] = useState({ x: 0, y: 0 });
//   const ref = useRef(null);

//   const handleMouseMove = (e) => {
//     if (!ref.current || blink) return;
//     const rect = ref.current.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
//     const y = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
//     setMouse({ x, y });
//   };

//   const triggerBlink = () => {
//     setBlink(true);
//     setTimeout(() => setBlink(false), 320);
//   };

//   return (
//     <div
//       ref={ref}
//       onMouseEnter={()=>setHover(true)}
//       onMouseLeave={()=>{ setHover(false); setMouse({x:0,y:0}); }}
//       onMouseMove={handleMouseMove}
//       onClick={triggerBlink}
//       style={{
//         width: '46px',
//         height: '46px',
//         borderRadius: '14px',
//         background: blink 
//           ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
//           : hover ? 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' : 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
//         border: '1px solid rgba(0,0,0,0.06)',
//         boxShadow: blink
//           ? '0 0 0 1px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.08)'
//           : hover ? '0 0 0 1px rgba(255,255,255,0.8), 0 8px 24px rgba(0,0,0,0.12), 0 0 24px rgba(103,232,249,0.18)' : '0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.06)',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         position: 'relative',
//         cursor: 'pointer',
//         transform: hover ? 'scale(1.05) translateY(-1px)' : 'scale(1)',
//         transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
//         overflow: 'hidden'
//       }}
//       title="Click to blink!"
//     >
//       <div style={{
//         position: 'absolute',
//         top: '1px',
//         left: '1px',
//         right: '1px',
//         height: '50%',
//         background: 'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, transparent 100%)',
//         borderRadius: '13px 13px 0 0',
//         pointerEvents: 'none'
//       }}/>

//       <svg width="32" height="32" viewBox="0 0 32 32" style={{ position: 'relative', zIndex: 1 }}>
//         {/* Eye - blinks on click */}
//         <g style={{
//           transform: blink ? 'scaleY(0.08)' : 'scaleY(1)',
//           transformOrigin: '16px 16px',
//           transition: blink ? 'transform 0.12s ease-in' : 'transform 0.2s 0.12s ease-out'
//         }}>
//           <path
//             d="M3 16 C3 16 9.5 6.5 16 6.5 C22.5 6.5 29 16 29 16 C29 16 22.5 25.5 16 25.5 C9.5 25.5 3 16 3 16Z"
//             fill="none"
//             stroke="#0f172a"
//             strokeWidth={hover ? "1.6" : "1.3"}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <path
//             d="M3 16 C3 16 9.5 6.5 16 6.5 C22.5 6.5 29 16 29 16"
//             fill="none"
//             stroke="#0f172a"
//             strokeWidth="1.9"
//             strokeLinecap="round"
//             opacity={hover ? 1 : 0.85}
//           />
//         </g>

//         {/* Closed eye line when blinking */}
//         {blink && (
//           <path
//             d="M3 16 Q16 16 29 16"
//             stroke="#0f172a"
//             strokeWidth="2"
//             strokeLinecap="round"
//             opacity="0.9"
//           />
//         )}

//         {/* N as pupil - hides when blinking */}
//         <g style={{ 
//           opacity: blink ? 0 : 1,
//           transform: `translate(${mouse.x}px, ${mouse.y}px) ${hover ? 'scale(1.08)' : 'scale(1)'}`,
//           transformOrigin: '16px 16px',
//           transition: blink ? 'opacity 0.08s ease' : 'all 0.15s ease'
//         }}>
//           <text
//             x="16"
//             y="20"
//             textAnchor="middle"
//             dominantBaseline="middle"
//             style={{
//               fontFamily: 'Playfair Display, serif',
//               fontWeight: 800,
//               fontSize: '14px',
//               fill: '#0f172a',
//             }}
//           >
//             N
//           </text>
//         </g>
        
//         {/* Highlight - hides when blinking */}
//         <g style={{ opacity: blink ? 0 : 1, transition: 'opacity 0.08s' }}>
//           <circle cx="12.8" cy="11.8" r="1.3" fill="#fff" opacity={hover ? 0.95 : 0.65} />
//         </g>
//       </svg>

//       <div style={{
//         position: 'absolute',
//         inset: 0,
//         background: 'radial-gradient(circle at 30% 30%, rgba(103,232,249,0.18) 0%, transparent 65%)',
//         opacity: hover && !blink ? 1 : 0,
//         transition: 'opacity 0.4s ease',
//         pointerEvents: 'none'
//       }}/>
//     </div>
//   );
// }

// export default function Navbar() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   return (
//     <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(7,10,20,0.88)', backdropFilter: 'blur(24px) saturate(1.2)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Playfair+Display:wght@600;700;800&display=swap');
//         .nav-font{font-family:'DM Sans',sans-serif}
//         .logo-font{font-family:'Playfair Display',serif}
//       `}</style>
//       <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//         <div onClick={()=>navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer' }}>
//           <PremiumNEyeLogo />
//           <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
//             <div style={{ display: 'flex', alignItems: 'baseline' }}>
//               <span className="logo-font" style={{ fontSize: '19px', fontWeight: 800, letterSpacing: '0.14em', color: '#fff', lineHeight: 1 }}>NEXUS</span>
//               <span className="logo-font" style={{ fontSize: '19px', fontWeight: 400, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.55)', lineHeight: 1 }}>OPTICS</span>
//             </div>
//             <span style={{ fontSize: '8.5px', letterSpacing: '0.24em', color: 'rgba(255,255,255,0.28)' }} className="nav-font">BIOMETRIC EYEWEAR • EST. MMXXIV</span>
//           </div>
//         </div>
//         <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="nav-font">
//           {links.map(l => {
//             const active = location.pathname === l.path;
//             return (
//               <button key={l.path} onClick={()=>navigate(l.path)} style={{ background: 'none', border: 'none', fontSize: '12.5px', fontWeight: active ? 700 : 500, letterSpacing: '0.06em', color: active ? '#fff' : 'rgba(255,255,255,0.42)', borderBottom: active ? '1.5px solid #fff' : '1.5px solid transparent', paddingBottom: '4px', cursor: 'pointer' }}>{l.label}</button>
//             );
//           })}
//         </nav>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//           <button style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.55)', cursor: 'pointer' }}><Search size={16}/></button>
//           <button onClick={()=>navigate('/lab')} style={{ background: '#fff', color: '#000', borderRadius: '12px', padding: '12px 22px', fontSize: '12.5px', fontWeight: 700, border: 'none', cursor: 'pointer' }} className="nav-font">Configure Vision</button>
//         </div>
//       </div>
//     </header>
//   );
// }

//------------N then eye icon -----------///

 import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';

const links = [
  { label: 'Home', path: '/' },
  { label: 'Lens Matrix', path: '/catalog' },
  { label: 'Prescription Lab', path: '/lab' },
  { label: 'Clinic Finder', path: '/clinics' },
  { label: 'Invoice', path: '/invoice' },
  { label: 'Our Story', path: '/about' },
];

function MorphNEye() {
  const [hover, setHover] = useState(false);
  const [isEye, setIsEye] = useState(false);

  return (
    <div
      onMouseEnter={()=>{ setHover(true); setIsEye(true); }}
      onMouseLeave={()=>{ setHover(false); setIsEye(false); }}
      onClick={()=>setIsEye(!isEye)}
      style={{
        width: '52px',
        height: '46px',
        borderRadius: '14px',
        background: hover ? '#fff' : 'rgba(255,255,255,0.92)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
        transform: hover ? 'scale(1.06)' : 'scale(1)',
        boxShadow: hover ? '0 8px 24px rgba(0,0,0,0.12), 0 0 20px rgba(103,232,249,0.15)' : '0 2px 8px rgba(0,0,0,0.06)'
      }}
    >
      <svg width="40" height="28" viewBox="0 0 40 28" style={{ overflow: 'visible' }}>
        {/* N path */}
        
        <g style={{ opacity: isEye ? 0 : 1, transform: isEye ? 'scale(0.6)' : 'scale(1)', transformOrigin: '20px 14px', transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)' }}>
          <path d="M6 22 L6 4 L8.5 4 L20 16.5 L20 4 L23 4 L23 22 L20.5 22 L9 9.5 L9 22 Z" fill="#0f172a" />
        </g>
        
        {/* Eye path - morphs from N */}
        <g style={{ opacity: isEye ? 1 : 0, transform: isEye ? 'scale(1)' : 'scale(1.4)', transformOrigin: '20px 14px', transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)' }}>
          <path d="M2 14 C2 14 10 3 20 3 C30 3 38 14 38 14 C38 14 30 25 20 25 C10 25 2 14 2 14Z" fill="none" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="20" cy="14" r="5" fill="none" stroke="#0f172a" strokeWidth="1.2" />
          <circle cx="20" cy="14" r="2" fill="#0f172a" />
          <circle cx="17.5" cy="11" r="1" fill="#fff" opacity="0.9" />
        </g>
      </svg>
    </div>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(7,10,20,0.92)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Playfair+Display:wght@700;800&display=swap'); .nav-font{font-family:'DM Sans',sans-serif} .logo-font{font-family:'Playfair Display',serif}`}</style>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div onClick={()=>navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer' }}>
          <MorphNEye />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="logo-font" style={{ fontSize: '19px', fontWeight: 800, letterSpacing: '0.14em', color: '#fff' }}>NEXUS<span style={{ fontWeight: 400, color: 'rgba(255,255,255,0.55)' }}>OPTICS</span></span>
            <span className="nav-font" style={{ fontSize: '8.5px', letterSpacing: '0.24em', color: 'rgba(255,255,255,0.28)' }}>N ↔ EYE MORPH • HOVER TO SEE</span>
          </div>
        </div>
        <nav style={{ display: 'flex', gap: '30px' }} className="nav-font">
          {links.map(l=>{
            const active = location.pathname===l.path;
            return <button key={l.path} onClick={()=>navigate(l.path)} style={{ background:'none', border:'none', fontSize:'12.5px', fontWeight: active?700:500, color: active?'#fff':'rgba(255,255,255,0.42)', borderBottom: active?'1.5px solid #fff':'1.5px solid transparent', paddingBottom:'4px', cursor:'pointer' }}>{l.label}</button>
          })}
        </nav>
        <div style={{ display:'flex', gap:'12px' }}>
          <button style={{ width:'42px', height:'42px', borderRadius:'12px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)', color:'rgba(255,255,255,0.55)' }}><Search size={16}/></button>
          <button onClick={()=>navigate('/lab')} className="nav-font" style={{ background:'#fff', color:'#000', borderRadius:'12px', padding:'12px 22px', fontSize:'12.5px', fontWeight:700, border:'none' }}>Configure Vision</button>
        </div>
      </div>
    </header>
  );
}  