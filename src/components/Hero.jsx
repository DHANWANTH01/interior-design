import { HERO_IMG, FALLBACK_IMG } from '../data';
import { handleAnchorClick } from '../scroll';

const PROOF = [
  { num: '120+', label: 'Projects Delivered' },
  { num: '4.9 / 5', label: 'Client Rating' },
  { num: '10+', label: 'Years of Craft' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <img
          src={HERO_IMG}
          alt=""
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMG;
          }}
        />
        <div className="hero-shade" />
      </div>

      <div className="hero-inner">
        <span className="hero-eyebrow hero-anim d1">
          Bespoke Interiors &middot; Timeless Spaces
        </span>
        <h1 className="hero-title hero-anim d2">
          Design.
          <br />
          Craft.
          <br />
          <em>Inspire.</em>
        </h1>
        <p className="hero-desc hero-anim d3">
          Creating extraordinary spaces through thoughtful architecture,
          timeless interiors and exceptional craftsmanship.
        </p>
        <div className="hero-actions hero-anim d4">
          <a href="#projects" className="btn btn-gold" onClick={(e) => handleAnchorClick(e, 'projects')}>
            Explore Projects <span className="arrow">→</span>
          </a>
          <a href="#contact" className="btn btn-outline-light" onClick={(e) => handleAnchorClick(e, 'contact')}>
            Book a Consultation
          </a>
        </div>
      </div>

      <button type="button" className="scroll-hint hero-anim d5" aria-label="Scroll to projects" onClick={(e) => handleAnchorClick(e, 'projects')}>
        Scroll
      </button>

      <div className="hero-proof hero-anim d5">
        {PROOF.map((item) => (
          <div className="hero-proof-item" key={item.label}>
            <span className="hero-proof-num">{item.num}</span>
            <span className="hero-proof-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
