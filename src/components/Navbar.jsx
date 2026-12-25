import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data';
import { handleAnchorClick, scrollToId } from '../scroll';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const onScroll = () => {
      let current = 'home';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // Only lock scroll while the mobile menu is open; always restore on
    // close/unmount so a stuck 'hidden' can never trap the page.
    if (!menuOpen) {
      document.body.style.overflow = '';
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled || menuOpen ? 'scrolled' : 'top'}`}>
        <div className="navbar-inner">
          <a href="#home" className="brand" aria-label="Maison Aurelia — home" onClick={(e) => handleAnchorClick(e, 'home')}>
            <span className="brand-name">
              Maison <span>Aurelia</span>
            </span>
            <span className="brand-tag">Interior Architecture &amp; Design</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link ${active === link.href.slice(1) ? 'active' : ''}`}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#contact" className="btn btn-gold-outline nav-cta" onClick={(e) => handleAnchorClick(e, 'contact')}>
            Book a Consultation
          </a>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={(e) => { e.preventDefault(); setMenuOpen(false); window.setTimeout(() => scrollToId(link.href), 80); }}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-gold" onClick={(e) => { e.preventDefault(); setMenuOpen(false); window.setTimeout(() => scrollToId('contact'), 80); }}>
          Book a Consultation
        </a>
        <p className="mobile-contact">
          hello@maisonaurelia.in &nbsp;·&nbsp; +91 98400 12345
          <br />
          Nungambakkam, Chennai
        </p>
      </div>
    </>
  );
}
