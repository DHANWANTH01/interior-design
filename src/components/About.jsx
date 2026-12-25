import { useReveal, useCountUp } from '../hooks';
import { FALLBACK_IMG, ABOUT_IMG, ABOUT_SECONDARY_IMG } from '../data';
import { handleAnchorClick } from '../scroll';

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
    <section className="section about light" id="about">
      <div className="container about-grid">
        <div className="about-media reveal" ref={mediaRef}>
          <div className="img-frame main-img">
            <img
              src={ABOUT_IMG}
              alt="A calm, beautifully designed living room by Maison Aurelia"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
          </div>
          <div className="img-frame small-img">
            <img
              src={ABOUT_SECONDARY_IMG}
              alt="Styled bedroom corner with gallery wall and warm timber furniture"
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
            A Studio for <em>Thoughtful Interiors.</em>
          </h2>
          <p>
            We design personalized interiors that blend aesthetics,
            functionality and comfort, turning houses into meaningful homes.
            Every project begins with how you live — your mornings, your
            gatherings, your quiet corners — and ends with a home that fits
            like it was always yours.
          </p>
          <p>
            Our language is quiet luxury: warm ivory, natural stone and
            timber, brass that ages gracefully, furniture made to last
            decades. We don&apos;t chase trends. We compose rooms around
            light, proportion and the people who live in them — and we stay
            until the last cushion is right.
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
              <span>Function first, beauty always — comfort is not optional.</span>
            </li>
          </ul>

          <div className="about-stats">
            <Stat value={120} suffix="+" label="Homes Designed" />
            <Stat value={10} suffix="+" label="Years of Experience" />
            <Stat value={85} suffix="+" label="Happy Clients" />
          </div>
          <p className="sample-note">
            Studio figures shown are illustrative examples.
          </p>

          <div className="about-cta">
            <a
              href="#process"
              className="btn btn-gold"
              onClick={(e) => handleAnchorClick(e, 'process')}
            >
              Discover Our Story <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
