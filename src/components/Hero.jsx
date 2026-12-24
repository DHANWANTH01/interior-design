import { useEffect, useState } from 'react';
import { HERO_IMG, FALLBACK_IMG } from '../data';
import { handleAnchorClick } from '../scroll';

export default function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-media">
        <img
          src={HERO_IMG}
          alt="Luxury modern living room designed by Maison Aurelia"
          fetchPriority="high"
          style={{ transform: `translateY(${offset * 0.28}px)` }}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMG;
          }}
        />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-eyebrow hero-anim d1">
          Luxury Interior Architecture &amp; Design Studio
        </span>
        <h1 className="hero-title hero-anim d2">
          Spaces That Inspire. <em>Designs That Last.</em>
        </h1>
        <p className="hero-studio-line hero-anim d2">
          Chennai &middot; Mumbai &middot; Bengaluru &nbsp;—&nbsp; 120+ homes delivered
        </p>
        <p className="hero-desc hero-anim d3">
          We create timeless interiors that bring architecture, aesthetics and
          everyday living together.
        </p>
        <div className="hero-actions hero-anim d4">
          <a href="#projects" className="btn btn-gold" onClick={(e) => handleAnchorClick(e, 'projects')}>
            Explore Our Projects <span className="arrow">→</span>
          </a>
          <a href="#contact" className="btn btn-outline" onClick={(e) => handleAnchorClick(e, 'contact')}>
            Book a Consultation
          </a>
        </div>
        <div className="hero-meta hero-anim d5">
          <div className="hero-meta-item">
            <div className="num">
              120<span>+</span>
            </div>
            <div className="label">Projects Delivered</div>
          </div>
          <div className="hero-meta-item">
            <div className="num">
              10<span>+</span>
            </div>
            <div className="label">Years of Craft</div>
          </div>
          <div className="hero-meta-item">
            <div className="num">
              85<span>+</span>
            </div>
            <div className="label">Happy Clients</div>
          </div>
        </div>
      </div>
      <button type="button" className="scroll-hint" aria-label="Scroll to About" onClick={(e) => handleAnchorClick(e, 'about')}>
        Scroll
      </button>
    </section>
  );
}
