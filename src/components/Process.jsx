import { useReveal } from '../hooks';
import { PROCESS_STEPS } from '../data';

const ICONS = {
  Discover: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  ),
  Design: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  ),
  Execute: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 2 2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  Handover: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
};

export default function Process() {
  const headRef = useReveal();
  const timelineRef = useReveal();

  return (
    <section className="section process tone-light" id="process">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">Our Design Process</span>
          <h2 className="section-title">
            From Idea to a <em>Beautiful Home.</em>
          </h2>
          <p className="section-sub">
            A clear, calm journey from first conversation to final handover —
            with you involved at every decision that matters, and free from
            every detail that does not.
          </p>
        </div>

        <div className="timeline reveal" ref={timelineRef}>
          {PROCESS_STEPS.map((step) => (
            <div className="step" key={step.num}>
              <div className="step-num">
                <span className="step-icon">{ICONS[step.title]}</span>
              </div>
              <div className="step-label">{step.num} {step.title}</div>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
