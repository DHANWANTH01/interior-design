import { NAV_LINKS, SERVICES, CONTACT_INFO } from '../data';
import { handleAnchorClick } from '../scroll';

export default function Footer({ onExploreService }) {
  const scrollToService = (title) => {
    onExploreService(title);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="brand" onClick={(e) => handleAnchorClick(e, 'home')}>
              <span className="brand-name">
                Maison <span>Aurelia</span>
              </span>
              <span className="brand-tag">Interior Architecture &amp; Design</span>
            </a>
            <p className="footer-about">
              A luxury interior architecture studio crafting timeless homes,
              hotels and workspaces across India and beyond — where
              architecture, aesthetics and everyday living meet.
            </p>
            <div className="social-row">
              <a href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" aria-label="Pinterest" onClick={(e) => e.preventDefault()}>
                <span className="social-letter">P</span>
              </a>
              <a href="#" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="5" width="20" height="14" rx="4" />
                  <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleAnchorClick(e, link.href)}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#testimonials" onClick={(e) => handleAnchorClick(e, 'testimonials')}>Testimonials</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <button onClick={() => scrollToService(s.title)}>{s.title}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <p className="footer-sample-note">Sample contact details</p>
            <p>{CONTACT_INFO.address}</p>
            <p>{CONTACT_INFO.phone}</p>
            <p>{CONTACT_INFO.email}</p>
            <p>{CONTACT_INFO.hours}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Maison Aurelia. All rights reserved.</span>
          <span>
            Crafted with care in Chennai · <a href="#home" onClick={(e) => handleAnchorClick(e, 'home')}>Back to top ↑</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
