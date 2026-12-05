import React from 'react';

export default function Footer({ onNavigate }) {
  const handleNav = (target, sectionId = null) => {
    if (onNavigate) {
      onNavigate(target, sectionId);
    } else {
      const id = sectionId || target;
      if (id === 'home' || id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer>
      <div className="container footer-inner">
        <button
          className="brand"
          data-testid="footer-brand"
          onClick={() => handleNav('top')}
          aria-label="Sanchari Home"
        >
          <span className="brand-mark">
            <img
              src="/assets/brand/sanchari-emblem.png"
              alt=""
              aria-hidden="true"
              className="footer-brand-emblem"
            />
          </span>
          Sanchari<span></span>
        </button>
        <p>Electrifying every mile.</p>
        <div className="footer-links">
          <button data-testid="footer-why" onClick={() => handleNav('why')}>
            Why Sanchari
          </button>
          <button data-testid="footer-services" onClick={() => handleNav('services')}>
            Services
          </button>
          <button data-testid="footer-contact" onClick={() => handleNav('contact')}>
            Contact
          </button>
        </div>
        <small>© 2026 Sanchari. Ride clean.</small>
      </div>
    </footer>
  );
}
