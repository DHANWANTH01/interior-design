import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { SERVICES, BUDGETS, CONTACT_INFO } from '../data';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  description: '',
};

export default function Contact({ preselectedService, onServiceConsumed }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const infoRef = useReveal();
  const formRef = useReveal();

  useEffect(() => {
    if (preselectedService) {
      setForm((f) => ({ ...f, service: preselectedService }));
      setSubmitted(null);
      onServiceConsumed?.();
    }
  }, [preselectedService, onServiceConsumed]);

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
    if (!form.service) errs.service = 'Please choose a service.';
    if (!form.budget) errs.budget = 'Please select an estimated budget.';
    if (!form.description.trim())
      errs.description = 'Please tell us a little about your project.';
    else if (form.description.trim().length < 10)
      errs.description = 'Please add a few more details (at least 10 characters).';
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

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="section-head reveal" ref={infoRef}>
          <span className="eyebrow">Get in Touch</span>
          <h2 className="section-title">
            Book Your <em>Consultation</em>
          </h2>
          <p className="section-sub">
            Tell us about your space and your dreams for it. We will reply
            within one working day with next steps and a consultation slot.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Visit the Studio</h3>
            <p>
              Our Chennai studio is open for walk-ins and private
              appointments. Come see materials, finishes and furniture in
              person — over a good filter coffee.
            </p>
            <div className="info-row">
              <div className="icon">⌖</div>
              <div>
                <div className="label">Studio Address</div>
                <div className="value">{CONTACT_INFO.address}</div>
              </div>
            </div>
            <div className="info-row">
              <div className="icon">✆</div>
              <div>
                <div className="label">Phone</div>
                <div className="value">{CONTACT_INFO.phone}</div>
              </div>
            </div>
            <div className="info-row">
              <div className="icon">✉</div>
              <div>
                <div className="label">Email</div>
                <div className="value">{CONTACT_INFO.email}</div>
              </div>
            </div>
            <div className="contact-hours">
              <strong>Studio Hours</strong>
              {CONTACT_INFO.hours}
              <br />
              Consultations by appointment on Sundays.
            </div>
          </div>

          <div className="contact-form-card reveal" ref={formRef}>
            {submitted ? (
              <div className="form-success" role="status">
                <div className="success-mark">✓</div>
                <h3>Thank You, {submitted.name.split(' ')[0]}.</h3>
                <p>
                  Your consultation request has been received. Our design team
                  will contact you within one working day to schedule your
                  session.
                </p>
                <div className="success-summary">
                  <div>
                    <span>Service</span>
                    <span>{submitted.service}</span>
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
              <form onSubmit={handleSubmit} noValidate>
                <h3>Start Your Project</h3>
                <p className="form-intro">
                  Fill in the details below — it takes less than a minute.
                </p>

                <div className="form-row">
                  <div className={fieldClass('name')}>
                    <label htmlFor="cf-name">
                      Full Name <span className="req">*</span>
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      placeholder="e.g. Ananya Sharma"
                      value={form.name}
                      onChange={set('name')}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>
                  <div className={fieldClass('email')}>
                    <label htmlFor="cf-email">
                      Email Address <span className="req">*</span>
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set('email')}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={fieldClass('phone')}>
                    <label htmlFor="cf-phone">
                      Phone Number <span className="req">*</span>
                    </label>
                    <input
                      id="cf-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={set('phone')}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone && <div className="field-error">{errors.phone}</div>}
                  </div>
                  <div className={fieldClass('budget')}>
                    <label htmlFor="cf-budget">
                      Estimated Budget <span className="req">*</span>
                    </label>
                    <select
                      id="cf-budget"
                      value={form.budget}
                      onChange={set('budget')}
                      aria-invalid={!!errors.budget}
                    >
                      <option value="">Select a budget range</option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    {errors.budget && <div className="field-error">{errors.budget}</div>}
                  </div>
                </div>

                <div className={fieldClass('service')}>
                  <label htmlFor="cf-service">
                    Service Required <span className="req">*</span>
                  </label>
                  <select
                    id="cf-service"
                    value={form.service}
                    onChange={set('service')}
                    aria-invalid={!!errors.service}
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.service && <div className="field-error">{errors.service}</div>}
                </div>

                <div className={fieldClass('description')}>
                  <label htmlFor="cf-description">
                    Project Description <span className="req">*</span>
                  </label>
                  <textarea
                    id="cf-description"
                    placeholder="Tell us about your space — size, location, style you love, timeline…"
                    value={form.description}
                    onChange={set('description')}
                    aria-invalid={!!errors.description}
                  />
                  {errors.description && (
                    <div className="field-error">{errors.description}</div>
                  )}
                </div>

                <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                  Request My Consultation <span className="arrow">→</span>
                </button>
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
