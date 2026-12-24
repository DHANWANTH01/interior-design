import { useReveal } from '../hooks';
import { SERVICES, FALLBACK_IMG } from '../data';

function ServiceImage({ service, className }) {
  return (
    <div className={`img-frame ${className || ''}`}>
      <img
        src={service.img}
        alt={service.title}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_IMG;
        }}
      />
    </div>
  );
}

export default function Services({ onExplore }) {
  const headRef = useReveal();
  const featureRef = useReveal();
  const gridRef = useReveal();

  const [feature, ...rest] = SERVICES;

  const handleExplore = (title) => {
    onExplore(title);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">What We Do</span>
          <h2 className="section-title">
            Services Crafted for <em>Exceptional Living</em>
          </h2>
          <p className="section-sub">
            Every service is delivered end to end — design, sourcing,
            execution and styling — by our own team, so nothing is lost
            between the drawing and the room.
          </p>
        </div>

        <article className="services-feature reveal" ref={featureRef}>
          <ServiceImage service={feature} />
          <div className="services-feature-body">
            <span className="num">Service 01 — Signature</span>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
            <div className="service-meta">
              <span>{feature.bestFor}</span>
              <span className="price">{feature.price}</span>
            </div>
            <div>
              <button className="text-link" onClick={() => handleExplore(feature.title)}>
                Explore Service <span>→</span>
              </button>
            </div>
          </div>
        </article>

        <div className="services-grid reveal" ref={gridRef}>
          {rest.map((service, i) => (
            <article
              key={service.title}
              className={`service-card ${service.layout === 'tall' ? 'tall' : ''} ${service.layout === 'wide' ? 'wide' : ''}`}
            >
              <ServiceImage service={service} />
              <div className="service-card-body">
                <span className="num">0{i + 2}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="service-meta">
                  <span>{service.bestFor}</span>
                  <span className="price">{service.price}</span>
                </div>
                <div>
                  <button
                    className="text-link dark"
                    onClick={() => handleExplore(service.title)}
                  >
                    Explore Service <span>→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
