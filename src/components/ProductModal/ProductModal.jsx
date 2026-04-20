import React from 'react';
import './ProductModal.css';

const ProductModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <button className="modal-close-btn" onClick={onClose}>
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <div className="modal-header">
          <div className="modal-super-title">ARCHIVE ADDITION</div>
          <h2 className="modal-title">Catalog New Master Record</h2>
        </div>

        <div className="modal-body">
          <div className="form-row">
            <div className="form-group">
              <label>PRODUCT NAME</label>
              <input type="text" placeholder="e.g. Sovereign Chronograph" />
            </div>
          </div>

          <div className="form-row two-cols">
            <div className="form-group">
              <label>CATEGORY</label>
              <div className="select-wrapper">
                <select defaultValue="">
                  <option value="" disabled hidden>Select Classification</option>
                  <option value="watches">Watches</option>
                  <option value="jewelry">Jewelry</option>
                  <option value="electronics">Electronics</option>
                </select>
                <span className="material-symbols-outlined select-icon">expand_more</span>
              </div>
            </div>
            <div className="form-group">
              <label>MSRP / PRICE</label>
              <div className="price-input-wrapper">
                <span className="currency-symbol">$</span>
                <input type="text" placeholder="0,000.00" />
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>WARRANTY TYPE</label>
              <div className="select-wrapper">
                <select defaultValue="">
                  <option value="" disabled hidden>Lifetime Craftsmanship Warranty</option>
                  <option value="lifetime">Lifetime Craftsmanship Warranty</option>
                  <option value="limited">Limited Warranty</option>
                </select>
                <span className="material-symbols-outlined select-icon">expand_more</span>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>PRODUCT DESCRIPTION</label>
              <textarea placeholder="Detail the craftsmanship, materials, and unique identifiers of this asset..."></textarea>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <div className="footer-left">
            <span className="material-symbols-outlined shield-icon">verified_user</span>
            <span className="security-text">ENCRYPTED ARCHIVE PROTOCOL ACTIVE</span>
          </div>
          <div className="footer-right">
            <button className="btn-clear" onClick={(e) => {
              // Clear logic would go here
              const inputs = e.target.closest('.modal-container').querySelectorAll('input, select, textarea');
              inputs.forEach(input => input.value = '');
            }}>CLEAR</button>
            <button className="btn-cancel" onClick={onClose}>CANCEL</button>
            <button className="btn-submit gold-gradient">ADD TO CATALOG</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
