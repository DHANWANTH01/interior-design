import { useReveal } from '../hooks';
import { TESTIMONIALS, FALLBACK_IMG } from '../data';

export default function Testimonials() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-head center reveal" ref={headRef}>
          <span className="eyebrow centered">Client Stories</span>
          <h2 className="section-title">
            What Our Clients <em>Say</em>
          </h2>
          <p className="section-sub">
            The truest measure of a design is how it feels to live with —
            years after handover.
          </p>
        </div>

        <div className="testi-grid reveal" ref={gridRef}>
          {TESTIMONIALS.map((t) => (
            <article className="testi-card" key={t.name}>
              <div className="testi-quote-mark">“</div>
              <div className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
