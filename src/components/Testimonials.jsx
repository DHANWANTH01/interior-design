import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { TESTIMONIALS, FALLBACK_IMG } from '../data';

export default function Testimonials() {
  const headRef = useReveal();
  const sliderRef = useReveal();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const t = window.setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      6000,
    );
    return () => window.clearInterval(t);
  }, [paused]);

  const t = TESTIMONIALS[index];

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-head center reveal" ref={headRef}>
          <span className="eyebrow centered">Client Stories</span>
          <h2 className="section-title">
            Loved by <em>Homeowners.</em>
          </h2>
          <p className="section-sub">
            The truest measure of a design is how it feels to live with —
            years after handover.
          </p>
        </div>

        <div
          className="testi-slider reveal"
          ref={sliderRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="testi-summary">
            <div className="testi-summary-score">
              <span className="stars" aria-label="4.9 out of 5 stars">★★★★★</span>
              <strong>4.9 / 5</strong>
              <span>— from 85+ clients</span>
            </div>
          </div>

          <div className="testi-slide" key={t.name}>
            <div className="testi-quote-mark">“</div>
            <blockquote>{t.quote}</blockquote>
            <div className="testi-person">
              <img
                src={t.img}
                alt={`Portrait of ${t.name}`}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMG;
                }}
              />
              <div>
                <div className="name">{t.name}</div>
                <div className="role">{t.role}</div>
                {t.project && <div className="testi-project">{t.project}</div>}
              </div>
            </div>
          </div>

          <div className="testi-controls">
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => setIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <div className="testi-dots" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}: ${item.name}`}
                  className={`testi-dot ${i === index ? 'active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => setIndex((index + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>

          <p className="testi-sample-note">
            Demo testimonials — real client reviews coming soon.
          </p>
        </div>
      </div>
    </section>
  );
}
