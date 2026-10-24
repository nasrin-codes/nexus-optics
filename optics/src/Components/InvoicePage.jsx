import React, { useState, useEffect } from 'react';
import { Eye, MapPin, Phone, FileText, Calendar, Wallet, Printer, RotateCcw, Plus, Trash2, Check, ChevronDown, X } from 'lucide-react';

const BRANCH_DIRECTORY = [
  { id: 1, name: "NEXUS OPTICALS - SHYAMBAZAR MAIN", shortName: "Shyambazar Main", address: "Shop No. 78, Ground Floor, Heritage Plaza, Bidhan Sarani Road, Kolkata - 700004", phone: "+91 68507 47345", gstin: "19AAAAA0000A1Z5", license: "KMC/12345678" },
  { id: 2, name: "NEXUS OPTICALS - HATIBAGAN HUB", shortName: "Hatibagan Hub", address: "88, Sri Aurobindo Sarani, Hatibagan, Kolkata - 700006", phone: "+91 33 2555 2222", gstin: "19AAAAA1111B1Z6", license: "KMC/87654321" },
  { id: 3, name: "NEXUS OPTICALS - BEHALA CENTER", shortName: "Behala Center", address: "45, Diamond Harbour Rd, Behala, Kolkata - 700038", phone: "+91 33 2444 3333", gstin: "19AAAAA2222C1Z7", license: "KMC/23456789" },
  { id: 4, name: "NEXUS OPTICALS - SALT LAKE STUDIO", shortName: "Salt Lake Studio", address: "Block CD, Sector 1, Salt Lake, Kolkata - 700064", phone: "+91 33 2333 4444", gstin: "19AAAAA3333D1Z8", license: "KMC/34567890" }
];

const OPTICAL_CATALOG = [
  { category: "Lenses", name: "Anti-Glare Single Vision Lenses", rate: 1200 },
  { category: "Lenses", name: "Blue-Cut Computer Lenses", rate: 1800 },
  { category: "Lenses", name: "Progressive Multi-Focal Lenses", rate: 3500 },
  { category: "Frames", name: "Designer Titanium Frame", rate: 2500 },
  { category: "Frames", name: "Flexible Acetate Frame", rate: 1500 },
  { category: "Solutions", name: "Multipurpose Contact Lens Solution (120ml)", rate: 350 },
  { category: "Eye Drops", name: "Lubricating Eye Drops / Artificial Tears", rate: 220 },
  { category: "Eye Drops", name: "Anti-Allergy Eye Drops", rate: 280 }
];

export default function InvoicePage() {
  const getInitialState = () => ({ name: '', phone: '', invoiceNo: `CVO-${Math.floor(100000 + Math.random()*900000)}`, date: new Date().toISOString().split('T')[0] });
  const [selectedBranch, setSelectedBranch] = useState(BRANCH_DIRECTORY[0]);
  const [customer, setCustomer] = useState(getInitialState());
  const [items, setItems] = useState([{ id: 1, desc: '', qty: 1, rate: '' }]);
  const [advancePaid, setAdvancePaid] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(()=>{
    const l=document.createElement('link'); l.href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@600&display=swap"; l.rel="stylesheet"; document.head.appendChild(l);
  }, []);

  const handleCustomerChange = (e)=>{ const {name, value}=e.target; setCustomer(p=>({...p, [name]: value})); };
  const handleItemChange = (id, field, value)=>{ setItems(p=>p.map(it=> it.id===id ? {...it, [field]: value} : it)); };
  const handleCatalogSelect = (id, cat)=>{ setItems(p=>p.map(it=> it.id===id ? {...it, desc: cat.name, rate: cat.rate} : it)); };
  const addItemRow = ()=> setItems(p=>[...p, { id: Date.now(), desc: '', qty: 1, rate: '' }]);
  const removeItemRow = (id)=>{ if(items.length===1) return; setItems(p=>p.filter(it=>it.id!==id)); };
  const handleReset = ()=>{ setCustomer(getInitialState()); setItems([{ id: 1, desc: '', qty: 1, rate: '' }]); setAdvancePaid(0); };

  const calcSub = (it)=> Number(it.rate||0)*Number(it.qty||1);
  const gross = items.reduce((s,it)=> s+calcSub(it), 0);
  const cgst = gross*0.025, sgst = gross*0.025, grand = gross+cgst+sgst, balance = grand - Number(advancePaid||0);

  // FIXED PRINT - Opens clean white window for PDF
  const handleSaveCopy = () => {
    if (!customer.name || grand===0) { alert('Fill Customer Name and at least one item'); return; }
    
    const invoiceHTML = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>${customer.invoiceNo} - NEXUS OPTICS</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@600&display=swap');
  body { font-family: 'DM Sans', sans-serif; margin: 0; padding: 32px; background: #fff; color: #0f172a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 16px; margin-bottom: 20px; }
  .brand h2 { margin: 0; font-family: 'Playfair Display', serif; font-size: 18px; }
  .brand p { margin: 4px 0; font-size: 11px; color: #64748b; }
  .tax-badge { background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 8px; font-size: 11px; font-weight: 700; }
  .meta { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 20px; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th { text-align: left; padding: 10px 8px; background: #f8fafc; border-bottom: 1px solid #cbd5e1; }
  td { padding: 10px 8px; border-bottom: 1px solid #f1f5f9; }
  .totals { display: flex; justify-content: flex-end; margin-top: 16px; }
  .totals-box { width: 260px; font-size: 12px; }
  .totals-box div { display: flex; justify-content: space-between; margin: 4px 0; }
  .grand { font-weight: 800; border-top: 1px solid #cbd5e1; padding-top: 8px; margin-top: 6px; }
  .balance { font-weight: 800; border-top: 2px solid #0f172a; padding-top: 8px; color: #dc2626; }
  .footer { display: flex; justify-content: space-between; border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px; }
  .stamp { width: 140px; height: 80px; border: 2px solid #0f172a; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; transform: rotate(-3deg); }
  .stamp span { font-size: 8px; font-weight: 700; }
  .stamp .brand-name { font-size: 12px; font-family: 'Playfair Display', serif; margin-top: 4px; }
  .watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%,-50%); opacity: 0.04; pointer-events: none; z-index: 0; }
  @media print { body { padding: 0; } }
</style>
</head>
<body>
  <div class="watermark">
    <svg width="320" height="320" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="1"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
  </div>
  <div class="header">
    <div class="brand">
      <h2>${selectedBranch.name}</h2>
      <p>${selectedBranch.address}</p>
      <p>Phone: ${selectedBranch.phone} | GSTIN: ${selectedBranch.gstin} | License: ${selectedBranch.license}</p>
    </div>
    <div style="text-align:right">
      <div class="tax-badge">TAX INVOICE</div>
      <div style="margin-top:8px; font-size:10px; color:#64748b">${selectedBranch.shortName}</div>
    </div>
  </div>

  <div class="meta">
    <div>
      <p><strong>Billed To:</strong> ${customer.name || '[Customer Name]'}</p>
      <p><strong>Phone:</strong> ${customer.phone || '[Phone]'}</p>
    </div>
    <div style="text-align:right">
      <p><strong>Invoice No:</strong> ${customer.invoiceNo}</p>
      <p><strong>Date:</strong> ${customer.date}</p>
    </div>
  </div>

  <table>
    <thead><tr><th>Description</th><th style="text-align:center">Qty</th><th style="text-align:right">Rate</th><th style="text-align:right">Amount</th></tr></thead>
    <tbody>
      ${items.map(it=>`<tr><td>${it.desc||'Optical Product / Service'}</td><td style="text-align:center">${it.qty}</td><td style="text-align:right">₹${it.rate||0}</td><td style="text-align:right; font-weight:600">₹${calcSub(it).toFixed(2)}</td></tr>`).join('')}
    </tbody>
  </table>

  <div class="totals">
    <div class="totals-box">
      <div><span>Subtotal:</span><span>₹${gross.toFixed(2)}</span></div>
      <div><span>CGST (2.5%):</span><span>₹${cgst.toFixed(2)}</span></div>
      <div><span>SGST (2.5%):</span><span>₹${sgst.toFixed(2)}</span></div>
      <div class="grand"><span>Grand Total:</span><span>₹${grand.toFixed(2)}</span></div>
      <div style="color:#059669"><span>Advance Paid:</span><span>- ₹${Number(advancePaid||0).toFixed(2)}</span></div>
      <div class="balance"><span>Balance Due:</span><span>₹${balance.toFixed(2)}</span></div>
    </div>
  </div>

  <div class="footer">
    <div style="max-width:300px">
      <strong style="font-size:11px">Terms & Conditions:</strong>
      <p style="font-size:10px; color:#64748b; line-height:16px; margin-top:6px">
        1. Goods once sold will not be taken back or exchanged after 7 days.<br>
        2. Prescription lenses are custom-cut and non-refundable.<br>
        3. Subject to local jurisdiction.
      </p>
    </div>
    <div class="stamp">
      <span>AUTHORIZED SIGNATORY</span>
      <span class="brand-name">NEXUS OPTICS</span>
      <span style="color:#0284c7; margin-top:2px">★ CERTIFIED LAB ★</span>
    </div>
  </div>
</body>
</html>`;

    const printWindow = window.open('', '_blank', 'width=900,height=700');
    printWindow.document.open();
    printWindow.document.write(invoiceHTML);
    printWindow.document.close();
    printWindow.onload = () => {
      setTimeout(()=>{
        printWindow.focus();
        printWindow.print();
        // Optional: close after print
        // printWindow.close();
      }, 500);
    };

    const archive = JSON.parse(localStorage.getItem('nexus_invoice_archive')||'[]');
    const newItem = { id: Date.now(), branchName: selectedBranch.shortName, invoiceNo: customer.invoiceNo, name: customer.name, date: customer.date, total: grand };
    localStorage.setItem('nexus_invoice_archive', JSON.stringify([newItem, ...archive]));
    setSaved(true);
    setTimeout(()=>setSaved(false), 2500);
  };

  return (
    <div style={{ background: '#070A14', minHeight: '100vh', padding: '28px 24px' }}>
      <style>{`.font-display{font-family:'Playfair Display',serif} .font-ui{font-family:'DM Sans',sans-serif}`}</style>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ background: 'linear-gradient(135deg, #111827 0%, #0B0F19 100%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h3 className="font-display" style={{ fontSize: '20px', color: '#fff', display: 'flex', gap: '8px', alignItems: 'center' }}><FileText size={18} color="#67e8f9"/> Billing Command Center</h3>
              <p className="font-ui" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>Dark form • White PDF print • No blank issue</p>
            </div>
            <button onClick={handleReset} className="font-ui" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '8px 14px', fontSize: '11px', color: 'rgba(255,255,255,0.6)', display: 'flex', gap: '6px', alignItems: 'center', cursor: 'pointer' }}><RotateCcw size={12}/> Reset</button>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label className="font-ui" style={{ fontSize: '11px', fontWeight: 700, color: '#67e8f9', marginBottom: '8px', display: 'block' }}>CHOOSE ISSUING BRANCH *</label>
            <select value={selectedBranch.id} onChange={e=>{ const f=BRANCH_DIRECTORY.find(b=>b.id===Number(e.target.value)); if(f) setSelectedBranch(f); }} style={{ width: '100%', background: '#111827', border: '1px solid rgba(103,232,249,0.25)', borderRadius: '10px', padding: '12px', color: '#fff', fontWeight: 700, fontSize: '12px' }}>
              {BRANCH_DIRECTORY.map(b=> <option key={b.id} value={b.id} style={{ background: '#111827', color: '#fff' }}>{b.name}</option>)}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <input type="text" name="name" value={customer.name} onChange={handleCustomerChange} placeholder="Customer Full Name *" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} />
            <input type="text" name="phone" value={customer.phone} onChange={handleCustomerChange} placeholder="Contact Phone" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} />
            <input type="text" name="invoiceNo" value={customer.invoiceNo} onChange={handleCustomerChange} placeholder="Invoice No" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
            <input type="date" name="date" value={customer.date} onChange={handleCustomerChange} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} />
            <input type="number" value={advancePaid} onChange={e=>setAdvancePaid(e.target.value)} placeholder="Advance Paid (₹)" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', padding: '12px', color: '#e2e8f0', fontSize: '12px', outline: 'none' }} />
          </div>

          <div style={{ marginTop: '20px', borderTop: '1px dashed rgba(255,255,255,0.08)', paddingTop: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h4 className="font-display" style={{ fontSize: '14px', color: '#fff' }}>Optical Inventory</h4>
              <button onClick={addItemRow} className="font-ui" style={{ background: 'rgba(103,232,249,0.1)', border: '1px solid rgba(103,232,249,0.18)', color: '#67e8f9', borderRadius: '8px', padding: '6px 12px', fontSize: '11px', cursor: 'pointer' }}>+ Add Item</button>
            </div>
            {items.map(item=>(
              <div key={item.id} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '10px', marginBottom: '8px' }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <select onChange={e=>{ const f=OPTICAL_CATALOG[e.target.value]; if(f) handleCatalogSelect(item.id, f); }} defaultValue="" style={{ flex: 1, background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '8px', color: '#94a3b8', fontSize: '11px' }}>
                    <option value="" disabled>-- Quick Pick Catalog --</option>
                    {OPTICAL_CATALOG.map((c,idx)=><option key={idx} value={idx} style={{ background: '#111827', color: '#fff' }}>[{c.category}] {c.name} (₹{c.rate})</option>)}
                  </select>
                  {items.length>1 && <button onClick={()=>removeItemRow(item.id)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '8px', padding: '8px 10px', color: '#f87171', cursor: 'pointer' }}><Trash2 size={12}/></button>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 0.5fr 0.7fr', gap: '8px' }}>
                  <input type="text" value={item.desc} onChange={e=>handleItemChange(item.id, 'desc', e.target.value)} placeholder="Description" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '9px', color: '#e2e8f0', fontSize: '11px' }} />
                  <input type="number" value={item.qty} onChange={e=>handleItemChange(item.id, 'qty', e.target.value)} placeholder="Qty" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '9px', color: '#e2e8f0', fontSize: '11px' }} />
                  <input type="number" value={item.rate} onChange={e=>handleItemChange(item.id, 'rate', e.target.value)} placeholder="Rate" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '9px', color: '#e2e8f0', fontSize: '11px' }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '14px' }} className="font-ui">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}><span>Subtotal</span><span>₹{gross.toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}><span>CGST 2.5% + SGST 2.5%</span><span>₹{(cgst+sgst).toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700, color: '#fff', marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}><span>Grand Total</span><span style={{ color: '#22c55e' }}>₹{grand.toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#f59e0b', marginTop: '4px' }}><span>Balance Due</span><span>₹{balance.toFixed(2)}</span></div>
          </div>

          <button onClick={handleSaveCopy} className="font-ui" style={{ width: '100%', marginTop: '16px', background: saved ? '#22c55e' : '#fff', color: saved ? '#fff' : '#000', border: 'none', borderRadius: '12px', padding: '14px', fontWeight: 700, fontSize: '13px', cursor: 'pointer', display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
            {saved ? <Check size={16}/> : <Printer size={16}/>} {saved ? 'Opening PDF...' : 'Save / Print Professional Invoice (Fixed PDF)'}
          </button>
          <p className="font-ui" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: '10px' }}>PDF will open in new window • White background • No more blank page like your screenshot</p>
        </div>
      </div>
    </div>
  );
}