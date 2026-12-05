import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'top', label: 'Home', testId: 'nav-home' },
  { id: 'fleet', label: 'Our Fleet', testId: 'nav-business' },
  { id: 'why', label: 'About Us', testId: 'nav-about' },
  { id: 'services', label: 'Services', testId: 'nav-services' },
  { id: 'contact', label: 'Contact Us', testId: 'nav-contact' },
];

export default function Header({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const triggerOffset = Math.min(200, Math.max(120, window.innerHeight * 0.25));
      let current = 'top';

      for (const item of NAV_ITEMS) {
        if (item.id === 'top') continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          current = item.id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateActiveSection);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleNav = (target, sectionId = null) => {
    const id = sectionId || target;
    setActiveSection(id === 'home' ? 'top' : id);
    if (onNavigate) {
      onNavigate(target, sectionId);
    } else {
      if (id === 'home' || id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileOpen(false);
  };

  return (
    <header className="nav-wrap">
      <nav className="nav container" data-testid="site-navigation">
        <button
          className="brand brand-nav-logo"
          data-testid="nav-brand"
          onClick={() => handleNav('top')}
          aria-label="Sanchari - Ride Smart. Ride Electric."
        >
          <img
            src="/assets/brand/sanchari-logo.png"
            alt="Sanchari - Ride Smart. Ride Electric."
            className="brand-logo-img"
          />
        </button>

        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              data-testid={item.testId}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <a
            href="https://play.google.com/store/apps/details?id=com.bijliride"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-store"
            data-testid="nav-download-app"
            aria-label="Get it on Google Play"
          >
            <img alt="GET IT ON Google Play" src="/assets/brand/play-badge.png" />
          </a>
          <button
            className="menu-button"
            data-testid="mobile-menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12h16"></path>
              <path d="M4 18h16"></path>
              <path d="M4 6h16"></path>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
