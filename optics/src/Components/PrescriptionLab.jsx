import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Check, RefreshCw, ShieldAlert, Eye, ScanEye, Zap, Layers, Activity, ChevronDown } from 'lucide-react';

// Custom Dark Select - fixes white dropdown bug
function DarkSelect({ value, onChange, options, small }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  
  useEffect(() => {
    const handle = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative', width: '100%' }}>
      <button
        type="button"
        onClick={()=>setOpen(!open)}
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.04)',
          border: open ? '1px solid rgba(103,232,249,0.35)' : '1px solid rgba(255,255,255,0.08)',
          borderRadius: '10px',
          padding: small ? '10px 12px' : '10px 12px',
          color: '#e2e8f0',
          fontSize: '13px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s',
          fontFamily: 'DM Sans, sans-serif'
        }}
      >
        <span>{value}</span>
        <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s', color: 'rgba(255,255,255,0.4)' }} />
      </button>
      
      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: 0,
          right: 0,
          background: '#111827',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px',
          overflow: 'hidden',
          zIndex: 50,
          boxShadow: '0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)',
          maxHeight: '180px',
          overflowY: 'auto'
        }}>
          {options.map(opt => (
            <div
              key={opt}
              onClick={()=>{ onChange(opt); setOpen(false); }}
              style={{
                padding: '10px 12px',
                fontSize: '13px',
                color: value===opt ? '#fff' : 'rgba(255,255,255,0.6)',
                background: value===opt ? 'rgba(103,232,249,0.12)' : 'transparent',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.15s',
                fontFamily: 'DM Sans, sans-serif'
              }}
              onMouseEnter={e=>{
                if (value!==opt) e.currentTarget.style.background='rgba(255,255,255,0.04)';
                if (value!==opt) e.currentTarget.style.color='#e2e8f0';
              }}
              onMouseLeave={e=>{
                if (value!==opt) e.currentTarget.style.background='transparent';
                if (value!==opt) e.currentTarget.style.color='rgba(255,255,255,0.6)';
              }}
            >
              {opt}
              {value===opt && <Check size={12} color="#67e8f9" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PrescriptionLab() {
  const [lensIndex, setLensIndex] = useState('1.61');
  const [coating, setCoating] = useState('anti-glare');
  const [pdMode, setPdMode] = useState('single');
  const [pd, setPd] = useState({ single: '63', R: '31.5', L: '31.5' });
  const [rx, setRx] = useState({ sphR: '0.00', sphL: '0.00', cylR: '0.00', cylL: '0.00', axisR: '90', axisL: '90' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const link = document.createElement('link');
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400;1,600&family=DM+Sans:wght@400;500;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const num = (v) => parseFloat(v) || 0;
  const errR = parseInt(rx.axisR) < 0 || parseInt(rx.axisR) > 180 || isNaN(parseInt(rx.axisR));
  const errL = parseInt(rx.axisL) < 0 || parseInt(rx.axisL) > 180 || isNaN(parseInt(rx.axisL));
  const hasErrors = errR || errL;
  const power = Math.max(Math.abs(num(rx.sphR)), Math.abs(num(rx.sphL))) + (Math.max(Math.abs(num(rx.cylR)), Math.abs(num(rx.cylL))) * 0.5);
  const thickness = Math.max(1.5, 4.2 + (power * 0.8) - ((parseFloat(lensIndex) - 1.5) * 5)).toFixed(1);
  const price = 120 + (lensIndex === '1.61' ? 40 : lensIndex === '1.67' ? 85 : lensIndex === '1.74' ? 150 : 0) + (coating === 'blue-shield' ? 35 : coating === 'photochromic' ? 65 : 0) + (power > 2 ? 30 : 0);

  const getThicknessColor = () => {
    const t = parseFloat(thickness);
    if (t < 2.5) return '#22c55e';
    if (t < 4) return '#eab308';
    return '#ef4444';
  };

  const sphOpts = ['-4.00','-3.00','-2.00','-1.00','0.00','+1.00','+2.00','+3.00','+4.00'];
  const cylOpts = ['-2.00','-1.50','-1.00','-0.50','0.00','+0.50','+1.00','+1.50','+2.00'];
  const coatingOpts = [
    { v: 'anti-glare', l: 'Crizal Sapphire Anti-Glare Matrix' },
    { v: 'blue-shield', l: 'Zeiss Digital Screen Blue Light Shield' },
    { v: 'photochromic', l: 'Gen S Transition Photochromic System' }
  ];

  return (
    <div style={{ background: '#070A14', minHeight: '100vh', padding: '32px 24px' }}>
      <style>{`
        .font-display{font-family:'Playfair Display',serif}
        .font-caption{font-family:'Cormorant Garamond',serif}
        .font-ui{font-family:'DM Sans',sans-serif}
        input[type=number]{background:rgba(255,255,255,0.04); color:#e2e8f0; border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:10px 12px; font-size:13px; outline:none; width:100%; font-family:'DM Sans',sans-serif}
        input[type=number]:focus{border-color:rgba(103,232,249,0.3); background:rgba(255,255,255,0.06)}
      `}</style>

      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(103,232,249,0.12)', border: '1px solid rgba(103,232,249,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#67e8f9' }}><ScanEye size={18}/></div>
          <div>
            <p className="font-ui" style={{ fontSize: '10px', letterSpacing: '0.18em', color: '#67e8f9', fontWeight: 700 }}>OCULAR CALIBRATION WORKSPACE</p>
            <h2 className="font-display" style={{ fontSize: '26px', color: '#fff', fontWeight: 700, marginTop: '2px' }}>Prescription Form Configurator</h2>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 380px', gap: '24px', alignItems: 'start' }}>
          <div style={{ background: 'linear-gradient(135deg, #111827 0%, #0B0F19 100%)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)', padding: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
            <p className="font-ui" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: '22px' }}>
              Input your exact diagnostic geometric parameters below. The system automatically charts thickness variables in real-time.
            </p>

            <div style={{ marginTop: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Eye size={16} color="#67e8f9" />
                <h4 className="font-display" style={{ color: '#fff', fontSize: '16px', fontWeight: 600 }}>Ophthalmic Lens Parameters</h4>
              </div>
              <div style={{ border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', overflow: 'visible', background: 'rgba(255,255,255,0.01)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', gap: '0', background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px 14px 0 0' }} className="font-ui">
                  {['Eye Perspective', 'Sphere (SPH)', 'Cylinder (CYL)', 'Axis (0°-180°)'].map(h => <div key={h} style={{ fontSize: '10px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{h}</div>)}
                </div>
                {[
                  { lbl: 'Right Eye (OD)', k: 'R', err: errR },
                  { lbl: 'Left Eye (OS)', k: 'L', err: errL }
                ].map(({lbl,k,err}) => (
                  <div key={k} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', gap: '12px', padding: '14px 16px', alignItems: 'center', background: err ? 'rgba(239,68,68,0.06)' : 'transparent' }}>
                    <div className="font-ui" style={{ fontSize: '13px', fontWeight: 600, color: err ? '#f87171' : '#e2e8f0' }}>{lbl}</div>
                    <DarkSelect value={rx[`sph${k}`]} onChange={v=>setRx(p=>({...p, [`sph${k}`]: v}))} options={sphOpts} />
                    <DarkSelect value={rx[`cyl${k}`]} onChange={v=>setRx(p=>({...p, [`cyl${k}`]: v}))} options={cylOpts} />
                    <input type="number" value={rx[`axis${k}`]} onChange={e=>setRx(p=>({...p, [`axis${k}`]: e.target.value}))} style={{ borderColor: err ? 'rgba(239,68,68,0.5)' : undefined }} />
                  </div>
                ))}
              </div>
              {hasErrors && (
                <div style={{ marginTop: '14px', display: 'flex', gap: '10px', alignItems: 'center', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '10px', padding: '12px 14px', color: '#fca5a5', fontSize: '12px' }} className="font-ui">
                  <ShieldAlert size={16} /> <span><strong>Axis Validation Failure:</strong> Axis must be 0-180°</span>
                </div>
              )}
            </div>

            <div style={{ marginTop: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <Activity size={16} color="#67e8f9" />
                  <h4 className="font-display" style={{ color: '#fff', fontSize: '16px', fontWeight: 600, margin: 0 }}>Pupillary Distance (PD)</h4>
                </div>
                <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.04)', borderRadius: '999px', padding: '4px', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {['single','dual'].map(m=>(
                    <button key={m} onClick={()=>setPdMode(m)} className="font-ui" style={{ border: 'none', borderRadius: '999px', padding: '7px 14px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', background: pdMode===m ? '#fff' : 'transparent', color: pdMode===m ? '#000' : 'rgba(255,255,255,0.5)', transition: 'all 0.2s' }}>
                      {m==='single' ? 'Single PD' : 'Dual PD'}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '18px' }}>
                {pdMode==='single' ? (
                  <div><label className="font-ui" style={{ fontSize: '11px', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)' }}>Combined Binocular Metric (mm)</label>
                    <input type="number" value={pd.single} onChange={e=>setPd(p=>({...p, single: e.target.value}))} style={{ marginTop: '8px', fontSize: '16px', fontWeight: 600 }} />
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {[
                      { l: 'Right Eye PD (OD)', k: 'R' },
                      { l: 'Left Eye PD (OS)', k: 'L' }
                    ].map(({l,k})=>(
                      <div key={k}><label className="font-ui" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{l}</label>
                        <input type="number" value={pd[k]} onChange={e=>setPd(p=>({...p, [k]: e.target.value}))} style={{ marginTop: '8px' }} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginTop: '32px' }}>
              <label className="font-ui" style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}><Layers size={12} color="#67e8f9"/> TARGET REFRACTIVE INDEX</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '12px' }}>
                {[
                  { l: '1.56 Standard', d: 'Everyday', v: '1.56' },
                  { l: '1.61 Thin Core', d: 'Most Popular', v: '1.61' },
                  { l: '1.67 Ultra Slim', d: 'High Power', v: '1.67' },
                  { l: '1.74 Absolute Thin', d: 'Max Thin', v: '1.74' }
                ].map(({l,d,v})=>(
                  <button key={v} onClick={()=>setLensIndex(v)} className="font-ui" style={{ textAlign: 'left', borderRadius: '12px', padding: '14px', border: lensIndex===v ? '1px solid rgba(103,232,249,0.3)' : '1px solid rgba(255,255,255,0.06)', background: lensIndex===v ? 'rgba(103,232,249,0.08)' : 'rgba(255,255,255,0.02)', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: lensIndex===v ? '#fff' : 'rgba(255,255,255,0.7)' }}>{l}</div>
                      <div style={{ fontSize: '10px', color: lensIndex===v ? '#67e8f9' : 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{d}</div>
                    </div>
                    {lensIndex===v && <div style={{ width: '20px', height: '20px', borderRadius: '999px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={12} color="#000" /></div>}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <label className="font-ui" style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={12} color="#67e8f9"/> PERFORMANCE COATING</label>
              <div style={{ marginTop: '12px' }}>
                <DarkSelect 
                  value={coatingOpts.find(o=>o.v===coating)?.l || coating} 
                  onChange={(label)=>{
                    const found = coatingOpts.find(o=>o.l===label);
                    if (found) setCoating(found.v);
                  }} 
                  options={coatingOpts.map(o=>o.l)} 
                />
              </div>
            </div>
          </div>

          <div style={{ position: 'sticky', top: '24px' }}>
            <div style={{ background: 'linear-gradient(180deg, #151E30 0%, #0E1422 100%)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,0.3)' }}>
              <div style={{ padding: '22px' }}>
                <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center', background: 'rgba(103,232,249,0.1)', border: '1px solid rgba(103,232,249,0.18)', borderRadius: '999px', padding: '6px 12px', fontSize: '10px', fontWeight: 700, color: '#67e8f9', letterSpacing: '0.08em' }} className="font-ui"><Sparkles size={11}/> LIVE LAB MATRIX</div>
                
                <h4 className="font-display" style={{ color: '#fff', fontSize: '16px', marginTop: '16px' }}>Configured Parameters</h4>
                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }} className="font-ui"><span style={{ color: 'rgba(255,255,255,0.4)' }}>Refractive Base:</span> <strong style={{ color: '#fff' }}>{lensIndex} Index</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }} className="font-ui"><span style={{ color: 'rgba(255,255,255,0.4)' }}>Coating Grid:</span> <strong style={{ color: '#fff', textTransform: 'capitalize' }}>{coating.replace('-', ' ')}</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }} className="font-ui"><span style={{ color: 'rgba(255,255,255,0.4)' }}>PD Alignment:</span> <strong style={{ color: '#fff' }}>{pdMode==='single' ? `${pd.single} mm` : `${pd.R}/${pd.L} mm`}</strong></div>
                </div>

                <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />

                <h5 className="font-ui" style={{ fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', fontWeight: 700, marginBottom: '14px' }}>STRUCTURAL LAB ESTIMATION</h5>
                
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '12px', padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '8px' }} className="font-ui">
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>Edge Profile</span>
                    <span style={{ color: getThicknessColor(), fontWeight: 700 }}>{thickness} mm</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ width: `${Math.min(100, (parseFloat(thickness)/6)*100)}%`, height: '100%', background: getThicknessColor(), borderRadius: '999px', transition: 'all 0.5s ease' }} />
                  </div>
                </div>

                <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', margin: '20px 0' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="font-ui" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Total Component Price:</span>
                  <strong className="font-display" style={{ fontSize: '22px', color: '#22c55e' }}>${price.toFixed(2)}</strong>
                </div>

                <button onClick={()=>{setSaved(true); setTimeout(()=>setSaved(false),2500);}} disabled={hasErrors} className="font-ui" style={{ width: '100%', marginTop: '18px', background: hasErrors ? 'rgba(255,255,255,0.06)' : saved ? '#22c55e' : '#fff', color: hasErrors ? 'rgba(255,255,255,0.3)' : saved ? '#fff' : '#000', border: 'none', borderRadius: '12px', padding: '14px', fontWeight: 700, fontSize: '13px', cursor: hasErrors ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.3s' }}>
                  {saved ? <Check size={16} /> : <RefreshCw size={14} />}
                  {saved ? 'Transmitted to Lab ✓' : 'Transmit Parameters to Lab'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}