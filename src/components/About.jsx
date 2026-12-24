import { useReveal, useCountUp } from '../hooks';
import { FALLBACK_IMG } from '../data';

function Stat({ value, suffix, label }) {
  const ref = useCountUp(value);
  return (
    <div className="stat">
      <div className="num">
        <span ref={ref}>0</span>
        <span>{suffix}</span>
      </div>
      <div className="label">{label}</div>
    </div>
  );
}

export default function About() {
  const mediaRef = useReveal();
  const copyRef = useReveal();

  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-media reveal" ref={mediaRef}>
          <div className="img-frame main-img">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1400&auto=format&fit=crop"
              alt="Elegant living room with designer furniture and warm lighting"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
          </div>
          <div className="img-frame small-img">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop"
              alt="Sculptural armchair in a styled interior corner"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
          </div>
          <div className="about-badge">
            <div className="years">10+</div>
            <div className="label">Years of Design Excellence</div>
          </div>
        </div>

        <div className="about-copy reveal" ref={copyRef}>
          <span className="eyebrow">About the Studio</span>
          <h2 className="section-title">
            Beyond Interiors. <em>Beyond Expectations.</em>
          </h2>
          <p>
            Founded in Chennai and working across India, Maison Aurelia is a
            luxury interior architecture studio built on one belief — a home
            should be as beautiful as it is liveable. Every line, material
            and shadow is considered, so the room feels effortless.
          </p>
          <p>
            Our language is quiet luxury: warm ivory, natural stone and
            timber, brass that ages gracefully, furniture made to last
            decades. We don’t chase trends. We compose rooms around light,
            proportion and the people who live in them.
          </p>
          <ul className="promise-list">
            <li>
              <span className="promise-num">i.</span>
              <span>One team, one point of contact — sketch to styling.</span>
            </li>
            <li>
              <span className="promise-num">ii.</span>
              <span>Fixed timelines and transparent costs, agreed up front.</span>
            </li>
            <li>
              <span className="promise-num">iii.</span>
              <span>We stay until the last cushion is right. Then we leave.</span>
            </li>
          </ul>
          <div className="about-signature">Aurelia Deshpande</div>
          <div className="about-role">Founder &amp; Principal Designer</div>

          <div className="about-stats">
            <Stat value={120} suffix="+" label="Completed Projects" />
            <Stat value={10} suffix="+" label="Years of Experience" />
            <Stat value={85} suffix="+" label="Happy Clients" />
          </div>
        </div>
      </div>
    </section>
  );
}
