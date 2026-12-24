import { useReveal } from '../hooks';
import { PROCESS_STEPS } from '../data';

export default function Process() {
  const headRef = useReveal();
  const timelineRef = useReveal();

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">How We Work</span>
          <h2 className="section-title">
            Our Design <em>Process</em>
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
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
