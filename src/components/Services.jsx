import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { SERVICES, FALLBACK_IMG } from '../data';
import { scrollToId } from '../scroll';
import Carousel from './Carousel';

function ServiceModal({ service, onClose, onBook }) {
  useEffect(() => {
    if (!service) return undefined;
    const prevOverflow = document.body.style.overflow;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
    >
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close service">
          ✕
        </button>
        <div className="dossier-hero">
          <img
            src={service.img}
            alt={service.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMG;
            }}
          />
          <div className="dossier-hero-caption">
            <span className="dossier-tag">{service.title}</span>
            <span>{service.price}</span>
          </div>
        </div>
        <div className="modal-body dossier-body">
          <h3>{service.title}</h3>
          <p className="dossier-loc">{service.bestFor}</p>
          <p>{service.desc}</p>

          <h4 className="dossier-h">What&apos;s included</h4>
          <ul className="dossier-list">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4 className="dossier-h">Design options</h4>
          <div className="service-options">
            {service.options.map((opt) => (
              <div className="service-option" key={opt.name}>
                <h5>{opt.name}</h5>
                <p>{opt.desc}</p>
              </div>
            ))}
          </div>

          <h4 className="dossier-h">Related interiors</h4>
          <div className="dossier-thumbs service-related">
            {service.related.map((src, i) => (
              <div className="dossier-thumb static" key={src}>
                <img
                  src={src}
                  alt={`${service.title} — related interior ${i + 1}`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                />
              </div>
            ))}
          </div>

          <p className="dossier-note">
            Prices are indicative — your final quote follows a site visit and
            a detailed brief.
          </p>
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => {
              onBook(service.title);
              onClose();
              window.setTimeout(() => scrollToId('contact'), 80);
            }}
          >
            Book a Consultation <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Services({ onExplore }) {
  const headRef = useReveal();
  const listRef = useReveal();
  const [selected, setSelected] = useState(null);

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">Our Services</span>
          <h2 className="section-title">
            What We <em>Create</em>
          </h2>
          <p className="section-sub">
            Every service is delivered end to end — design, sourcing,
            execution and styling — by our own team, so nothing is lost
            between the drawing and the room.
          </p>
        </div>

        <div className="reveal" ref={listRef}>
          <Carousel label="Services carousel">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="service-card"
                onClick={() => setSelected(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setSelected(service);
                }}
                aria-label={`Learn more about ${service.title}`}
              >
                <div className="img-frame">
                  <img
                    src={service.img}
                    alt={service.title}
                    loading="lazy"
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                  />
                </div>
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <span className="service-card-price">{service.price}</span>
                  <span className="text-link">
                    Explore <span>→</span>
                  </span>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </div>

      <ServiceModal
        service={selected}
        onClose={() => setSelected(null)}
        onBook={onExplore}
      />
    </section>
  );
}
