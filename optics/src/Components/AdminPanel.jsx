import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Upload, X, Eye, LogOut, Lock, ShieldCheck, Edit3, Check, Settings, EyeOff } from 'lucide-react';

const ADMIN_PASSWORD = '123nexus';

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', specTag: 'SmartView Matrix', miniTag: 'ROUND FIT', parameter: '1.61 Index', caption: 'See Clearly. Live Beautifully.', tagline: 'Defy glare. Capture clarity.', description: '', feature1: 'Custom Lens Tech', feature2: 'Premium Build', feature3: 'NEXUS Certified', image: '' });
  const [preview, setPreview] = useState('');
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const logged = localStorage.getItem('nexus_admin_logged');
    if (logged === 'true') setIsLoggedIn(true);
    const saved = localStorage.getItem('nexus_optics_catalog');
    if (saved) { try { setProducts(JSON.parse(saved)); } catch {} }
  }, []);

  const handleLogin = (e) => { e.preventDefault(); if (password===ADMIN_PASSWORD){ localStorage.setItem('nexus_admin_logged','true'); setIsLoggedIn(true); setPassword(''); } else alert('Wrong password! Default is nexus2026'); };
  const handleLogout = () => { localStorage.removeItem('nexus_admin_logged'); setIsLoggedIn(false); };
  const saveStorage = (list) => { localStorage.setItem('nexus_optics_catalog', JSON.stringify(list)); setProducts(list); };

  const handleImageUpload = (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (file.size>2*1024*1024){ alert('Max 2MB'); return; }
    const reader=new FileReader(); reader.onload=ev=>{ setForm(f=>({...f, image: ev.target.result})); setPreview(ev.target.result); }; reader.readAsDataURL(file);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name||!form.price||!form.image){ alert('Name, Price, Image required'); return; }
    if (!form.description){ alert('Description required - like your static frames have'); return; }
    const features = [form.feature1, form.feature2, form.feature3].filter(Boolean);
    if (editingId){
      const updated = products.map(p=> p.id===editingId ? {...p, brandName: form.name, specTag: form.specTag, miniTag: form.miniTag, parameter: form.parameter, caption: form.caption, tagline: form.tagline, description: form.description, features, image: form.image, gallery: [form.image], price: form.price.startsWith('₹')?form.price:`₹${form.price}`, id: editingId } : p);
      saveStorage(updated); setEditingId(null);
    } else {
      const newP = { id: `dyn-${Date.now()}`, brandName: form.name, image: form.image, gallery: [form.image], specTag: form.specTag, miniTag: form.miniTag, parameter: form.parameter, price: form.price.startsWith('₹')?form.price:`₹${form.price}`, caption: form.caption, tagline: form.tagline, description: form.description, features, isStatic: false };
      saveStorage([...products, newP]);
    }
    setForm({ name: '', price: '', specTag: 'SmartView Matrix', miniTag: 'ROUND FIT', parameter: '1.61 Index', caption: 'See Clearly. Live Beautifully.', tagline: '', description: '', feature1: 'Custom Lens Tech', feature2: 'Premium Build', feature3: 'NEXUS Certified', image: '' });
    setPreview('');
  };

  if (!isLoggedIn){
    return (
      <div style={{ background: '#070A14', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ background: 'linear-gradient(135deg, #111827 0%, #0B0F19 100%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '400px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(103,232,249,0.12)', border: '1px solid rgba(103,232,249,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: '#67e8f9' }}><Lock size={20}/></div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', color: '#fff', textAlign: 'center', fontWeight: 700 }}>Admin Access Only</h2>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: '6px' }}>Enter owner password to manage optics</p>
          <form onSubmit={handleLogin} style={{ marginTop: '20px' }}>
            <div style={{ position: 'relative' }}>
              <input type={showPass?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter admin password" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '13px 40px 13px 14px', color: '#fff', fontSize: '13px', outline: 'none' }} />
              <button type="button" onClick={()=>setShowPass(!showPass)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>{showPass?<EyeOff size={16}/>:<Eye size={16}/>}</button>
            </div>
            <button type="submit" style={{ width: '100%', marginTop: '14px', background: '#fff', color: '#000', border: 'none', borderRadius: '12px', padding: '13px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck size={14}/> Unlock Admin Panel</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#070A14', minHeight: '100vh', padding: '24px' }}>
      <style>{`.font-display{font-family:'Playfair Display',serif} .font-ui{font-family:'DM Sans',sans-serif}`}</style>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Settings size={18} color="#000"/></div>
            <div><h1 className="font-display" style={{ fontSize: '20px', color: '#fff', fontWeight: 700 }}>Owner Panel • Optics Manager</h1><p className="font-ui" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Admin only • {products.length} dynamic products with desc</p></div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={()=>navigate('/catalog')} className="font-ui" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '10px 14px', fontSize: '11px', color: 'rgba(255,255,255,0.6)', display: 'flex', gap: '6px', alignItems: 'center', cursor: 'pointer' }}><Eye size={12}/> View as Client</button>
            <button onClick={handleLogout} className="font-ui" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.18)', borderRadius: '10px', padding: '10px 14px', fontSize: '11px', color: '#f87171', display: 'flex', gap: '6px', alignItems: 'center', cursor: 'pointer' }}><LogOut size={12}/> Logout</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: '20px' }}>
          <div style={{ background: 'linear-gradient(135deg, #111827 0%, #0B0F19 100%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '20px', height: 'fit-content', position: 'sticky', top: '20px', overflowY: 'auto', maxHeight: '90vh' }}>
            <h3 className="font-display" style={{ fontSize: '15px', color: '#fff', marginBottom: '14px', display: 'flex', gap: '8px', alignItems: 'center' }}><Plus size={14} color="#67e8f9"/> {editingId?'Edit Product':'Add New Optics'}</h3>
            <div className="font-ui" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>NAME *</label><input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="e.g. Ray-Ban Optical Frame" style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>PRICE ₹ *</label><input value={form.price} onChange={e=>setForm({...form, price: e.target.value})} placeholder="755" style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} /></div>
                <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>FIT</label><select value={form.miniTag} onChange={e=>setForm({...form, miniTag: e.target.value})} style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px' }}><option>ROUND FIT</option><option>OVAL FIT</option><option>SQUARE FIT</option><option>DAILY FIT</option><option>MONTHLY FIT</option><option>KIDS FIT</option><option>HAVANA FIT</option><option>SQUARE FIT</option></select></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>SPEC TAG</label><input value={form.specTag} onChange={e=>setForm({...form, specTag: e.target.value})} placeholder="Shatterproof Poly" style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} /></div>
                <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>PARAMETER</label><input value={form.parameter} onChange={e=>setForm({...form, parameter: e.target.value})} placeholder="1.61 Index" style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} /></div>
              </div>
              <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>CAPTION</label><input value={form.caption} onChange={e=>setForm({...form, caption: e.target.value})} placeholder="See Clearly. Live Beautifully." style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} /></div>
              <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>TAGLINE</label><input value={form.tagline} onChange={e=>setForm({...form, tagline: e.target.value})} placeholder="Defy glare. Capture clarity." style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} /></div>
              <div><label style={{ fontSize: '10px', color: '#ff9b9b' }}>DESCRIPTION * (Like static frames)</label><textarea value={form.description} onChange={e=>setForm({...form, description: e.target.value})} placeholder="e.g. Engineered with anti-reflective tech, Ray-Ban Optical Frame offers durability against scratches and UV protection for everyday wear." rows={4} style={{ width: '100%', marginTop: '6px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '10px', padding: '11px', color: '#e2e8f0', fontSize: '12px', outline: 'none', resize: 'vertical' }} /></div>
              <div><label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>FEATURES (3)</label><div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}><input value={form.feature1} onChange={e=>setForm({...form, feature1: e.target.value})} placeholder="Feature 1" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '9px', color: '#e2e8f0', fontSize: '11px' }} /><input value={form.feature2} onChange={e=>setForm({...form, feature2: e.target.value})} placeholder="Feature 2" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '9px', color: '#e2e8f0', fontSize: '11px' }} /><input value={form.feature3} onChange={e=>setForm({...form, feature3: e.target.value})} placeholder="Feature 3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '9px', color: '#e2e8f0', fontSize: '11px' }} /></div></div>
              <div>
                <label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>IMAGE *</label>
                <label style={{ marginTop: '6px', background: 'rgba(103,232,249,0.08)', border: '1px dashed rgba(103,232,249,0.25)', borderRadius: '10px', padding: '11px', fontSize: '11px', color: '#67e8f9', display: 'flex', gap: '6px', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Upload size={12}/> Upload Image<input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} /></label>
                <input value={form.image.startsWith('data:')?'':form.image} onChange={e=>{setForm({...form, image: e.target.value}); setPreview(e.target.value);}} placeholder="Or paste https:// URL" style={{ width: '100%', marginTop: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '10px', color: 'rgba(255,255,255,0.5)', fontSize: '11px', outline: 'none' }} />
                {preview && <div style={{ marginTop: '10px', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', height: '160px', background: '#0B0F19', position: 'relative' }}><img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /><button type="button" onClick={()=>{setPreview(''); setForm(f=>({...f, image: ''}))}} style={{ position: 'absolute', top: '8px', right: '8px', width: '24px', height: '24px', borderRadius: '999px', background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><X size={12}/></button></div>}
              </div>
              <button onClick={handleAdd} style={{ marginTop: '6px', background: '#fff', color: '#000', border: 'none', borderRadius: '12px', padding: '13px', fontWeight: 700, fontSize: '12px', cursor: 'pointer', display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center' }}>{editingId?<><Edit3 size={14}/> Update Optics</>:<><Check size={14}/> Add to Catalog</>}</button>
            </div>
          </div>
          <div>
            <h3 className="font-display" style={{ fontSize: '16px', color: '#fff', marginBottom: '12px' }}>Dynamic Products ({products.length})</h3>
            {products.length===0 ? <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '16px', padding: '40px', textAlign: 'center' }}><p className="font-ui" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.3)' }}>No dynamic products yet.</p></div> : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
                {products.map(p=>(
                  <div key={p.id} style={{ background: 'linear-gradient(180deg, #151E30 0%, #0E1422 100%)', border: '1px solid rgba(103,232,249,0.18)', borderRadius: '16px', overflow: 'hidden' }}>
                    <div style={{ height: '160px', background: '#0B0F19', position: 'relative' }}><img src={p.image} alt={p.brandName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /><span style={{ position: 'absolute', top: '10px', left: '10px', background: '#67e8f9', color: '#000', fontSize: '9px', fontWeight: 700, padding: '4px 8px', borderRadius: '6px' }}>DYNAMIC</span><div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '6px' }}><button onClick={()=>{ setForm({ name: p.brandName, price: p.price.replace(/[^0-9]/g,''), specTag: p.specTag, miniTag: p.miniTag, parameter: p.parameter, caption: p.caption, tagline: p.tagline, description: p.description, feature1: p.features?.[0]||'', feature2: p.features?.[1]||'', feature3: p.features?.[2]||'', image: p.image }); setPreview(p.image); setEditingId(p.id); }} style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(255,255,255,0.9)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Edit3 size={12} color="#000"/></button><button onClick={()=>{ if(confirm('Delete?')) saveStorage(products.filter(x=>x.id!==p.id)); }} style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(239,68,68,0.9)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Trash2 size={12} color="#fff"/></button></div></div>
                    <div style={{ padding: '12px' }}><div className="font-ui" style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#67e8f9' }}>{p.miniTag}</div><div className="font-display" style={{ fontSize: '14px', color: '#fff', fontWeight: 600, marginTop: '4px' }}>{p.brandName}</div><p className="font-ui" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '6px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{p.description}</p><div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}><span className="font-ui" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{p.parameter}</span><span className="font-display" style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>{p.price}</span></div></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}