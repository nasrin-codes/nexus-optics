import React from 'react';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, darkMode }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const totalCost = subtotal + (subtotal * 0.08);

  return (
    <div className="drawer-overlay">
      <div className="drawer-click-capture" onClick={onClose} />
      <div className={`drawer-panel-body ${darkMode ? 'dark' : 'light'}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">Matrix Manifest ({cartItems.length})</h3>
          <button onClick={onClose} className="drawer-close-btn">✕</button>
        </div>
        
        <div className="drawer-items-container">
          {cartItems.length === 0 ? (
            <div className="drawer-empty-state">Your manifest workspace is empty.</div>
          ) : (
            cartItems.map((item, index) => (
              <div key={index} className={`drawer-item-row ${darkMode ? 'dark-row' : 'light-row'}`}>
                <div className="drawer-item-meta">
                  <div>
                    <span className="item-matrix-badge">{item.spec}</span>
                    <h4 className="item-matrix-title">{item.title}</h4>
                  </div>
                  <div className="item-price-removal">
                    <span className="item-matrix-price">${item.price}</span>
                    <button onClick={() => onRemoveItem(index)} className="item-delete-btn">Delete</button>
                  </div>
                </div>
                {item.lensSpecs && (
                  <div className={`drawer-presc-grid ${darkMode ? 'dark-grid' : 'light-grid'}`}>
                    <div><span className="grid-lbl">SPH</span><b>{item.lensSpecs.sph.toFixed(2)}</b></div>
                    <div><span className="grid-lbl">CYL</span><b>{item.lensSpecs.cyl.toFixed(2)}</b></div>
                    <div><span className="grid-lbl">AXIS</span><b>{item.lensSpecs.axis}°</b></div>
                    <div><span className="grid-lbl">PD</span><b>{item.lensSpecs.pd}mm</b></div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="receipt-calculation-block">
              <div className="receipt-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="receipt-line border-dashed"><span>Tax (8%)</span><span>${(subtotal * 0.08).toFixed(2)}</span></div>
              <div className="receipt-line final-total"><span>Total Cost Matrix</span><span className="color-highlight">${totalCost.toFixed(2)}</span></div>
            </div>
            <button className="secure-checkout-btn">Secure Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}