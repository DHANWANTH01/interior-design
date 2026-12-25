import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { SERVICES, PROPERTY_TYPES, BUDGETS, CONTACT_IMG, FALLBACK_IMG } from '../data';

// TODO: replace with the studio's WhatsApp business number, e.g. '919840012345'.
// Until a number is set here, the WhatsApp button shows a note instead of
// opening a chat — no number is invented in the UI.
const WHATSAPP_NUMBER = '';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  propertyType: '',
  location: '',
  budget: '',
  requirements: '',
};

export default function Contact({ preselectedService, onServiceConsumed, prefillMessage, onPrefillConsumed }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [waNote, setWaNote] = useState(false);
  const infoRef = useReveal();
  const formRef = useReveal();

  useEffect(() => {
    if (preselectedService) {
      // Service titles are options in the Property Type dropdown.
      setForm((f) => ({ ...f, propertyType: preselectedService }));
      setSubmitted(null);
      onServiceConsumed?.();
    }
  }, [preselectedService, onServiceConsumed]);

  useEffect(() => {
    if (prefillMessage) {
      setForm((f) => ({ ...f, requirements: prefillMessage }));
      setSubmitted(null);
      onPrefillConsumed?.();
    }
  }, [prefillMessage, onPrefillConsumed]);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your full name.';
    if (!form.email.trim()) errs.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(form.email.trim()))
      errs.email = 'Please enter a valid email address.';
    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) errs.phone = 'Please enter your phone number.';
    else if (digits.length < 10)
      errs.phone = 'Please enter a valid phone number (at least 10 digits).';
    if (!form.location.trim()) errs.location = 'Please enter the project location.';
    if (!form.propertyType) errs.propertyType = 'Please choose a property type.';
    if (!form.budget) errs.budget = 'Please select a budget range.';
    if (!form.requirements.trim())
      errs.requirements = 'Please tell us a little about your project.';
    else if (form.requirements.trim().length < 10)
      errs.requirements = 'Please add a few more details (at least 10 characters).';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      const firstError = document.querySelector('.form-field.invalid input, .form-field.invalid select, .form-field.invalid textarea');
      firstError?.focus();
      return;
    }
    setSubmitted({ ...form });
  };

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setSubmitted(null);
  };

  const fieldClass = (name) => `form-field ${errors[name] ? 'invalid' : ''}`;

  const waHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hello Maison Aurelia, I would like to book a consultation${form.name ? ` — ${form.name}` : ''}.`,
      )}`
    : null;

  return (
    <section className="section contact tone-light" id="contact">
      <div className="container">
        <div className="contact-split">
          <div className="contact-photo reveal" ref={infoRef}>
            <div className="img-frame">
              <img
                src={CONTACT_IMG}
                alt="A warm, beautifully styled interior by Maison Aurelia"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMG;
                }}
              />
            </div>
            <div className="contact-photo-card">
              <div className="contact-photo-num">120+</div>
              <div className="contact-photo-label">Homes designed across India</div>
            </div>
          </div>

          <div className="contact-form-wrap reveal" ref={formRef}>
            <span className="eyebrow">Get in Touch</span>
            <h2 className="section-title">
              Let&apos;s Design <em>Your Space.</em>
            </h2>
            <p className="section-sub">
              Have a project in mind? Get in touch for a personalised
              consultation.
            </p>

            {submitted ? (
              <div className="form-success light" role="status">
                <div className="success-mark">✓</div>
                <h3>Thank You, {submitted.name.split(' ')[0]}.</h3>
                <p>
                  Your consultation request has been received. Our design team
                  will contact you within one working day to schedule your
                  session.
                </p>
                <div className="success-summary">
                  <div>
                    <span>Property Type</span>
                    <span>{submitted.propertyType}</span>
                  </div>
                  <div>
                    <span>Location</span>
                    <span>{submitted.location}</span>
                  </div>
                  <div>
                    <span>Budget</span>
                    <span>{submitted.budget}</span>
                  </div>
                  <div>
                    <span>Email</span>
                    <span>{submitted.email}</span>
                  </div>
                  <div>
                    <span>Phone</span>
                    <span>{submitted.phone}</span>
                  </div>
                </div>
                <button className="btn btn-dark" onClick={reset}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="contact-form">
                <div className="form-row">
                  <div className={fieldClass('name')}>
                    <label htmlFor="cf-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={set('name')}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>
                  <div className={fieldClass('phone')}>
                    <label htmlFor="cf-phone">
                      Phone Number <span className="req">*</span>
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={set('phone')}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <div className="field-error">{errors.phone}</div>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={fieldClass('email')}>
                    <label htmlFor="cf-email">
                      Email Address <span className="req">*</span>
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={set('email')}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>
                  <div className={fieldClass('location')}>
                    <label htmlFor="cf-location">
                      Location <span className="req">*</span>
                    </label>
                    <input
                      id="cf-location"
                      type="text"
                      placeholder="Location"
                      value={form.location}
                      onChange={set('location')}
                      aria-invalid={!!errors.location}
                    />
                    {errors.location && <div className="field-error">{errors.location}</div>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={fieldClass('propertyType')}>
                    <label htmlFor="cf-type">
                      Property Type <span className="req">*</span>
                    </label>
                    <select
                      id="cf-type"
                      value={form.propertyType}
                      onChange={set('propertyType')}
                      aria-invalid={!!errors.propertyType}
                    >
                      <option value="">Property Type</option>
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                      {SERVICES.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    {errors.propertyType && <div className="field-error">{errors.propertyType}</div>}
                  </div>
                  <div className={fieldClass('budget')}>
                    <label htmlFor="cf-budget">
                      Budget Range <span className="req">*</span>
                    </label>
                    <select
                      id="cf-budget"
                      value={form.budget}
                      onChange={set('budget')}
                      aria-invalid={!!errors.budget}
                    >
                      <option value="">Budget Range</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    {errors.budget && <div className="field-error">{errors.budget}</div>}
                  </div>
                </div>

                <div className={fieldClass('requirements')}>
                  <label htmlFor="cf-requirements">
                    Project Requirements <span className="req">*</span>
                  </label>
                  <textarea
                    id="cf-requirements"
                    placeholder="Tell us about your project..."
                    value={form.requirements}
                    onChange={set('requirements')}
                    aria-invalid={!!errors.requirements}
                  />
                  {errors.requirements && (
                    <div className="field-error">{errors.requirements}</div>
                  )}
                </div>

                <div className="contact-actions">
                  <button type="submit" className="btn btn-gold">
                    Book a Consultation <span className="arrow">→</span>
                  </button>
                  {waHref ? (
                    <a
                      className="btn btn-whatsapp"
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="wa-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .6-.2 1.1z" />
                        </svg>
                      </span>
                      Chat on WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-whatsapp"
                      onClick={() => setWaNote(true)}
                    >
                      <span className="wa-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .6-.2 1.1z" />
                        </svg>
                      </span>
                      Chat on WhatsApp
                    </button>
                  )}
                </div>
                {waNote && (
                  <p className="form-note">
                    WhatsApp chat activates once the studio adds its number
                    (WHATSAPP_NUMBER in Contact.jsx).
                  </p>
                )}
                <p className="form-note">
                  Demo form — no data leaves your browser. We never share your
                  details.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
