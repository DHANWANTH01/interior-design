import { NAV_LINKS, SERVICES, CONTACT_INFO, FALLBACK_IMG } from '../data';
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
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                IG
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" aria-label="Pinterest">
                PIN
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                IN
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                FB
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
                <a href="#gallery" onClick={(e) => handleAnchorClick(e, 'gallery')}>Gallery</a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleAnchorClick(e, 'testimonials')}>Testimonials</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <button onClick={() => scrollToService(s.title)}>{s.title}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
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
