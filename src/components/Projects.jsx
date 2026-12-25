import { useReveal } from '../hooks';
import { PROJECTS, FALLBACK_IMG } from '../data';
import Carousel from './Carousel';

export default function Projects({ onViewProject }) {
  const headRef = useReveal();
  const listRef = useReveal();

  return (
    <section className="section projects tone-light" id="projects">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <span className="eyebrow">Featured Projects</span>
          <h2 className="section-title">
            Our Interior <em>Projects</em>
          </h2>
          <p className="section-sub">
            A curated collection of home interiors designed with purpose,
            comfort and style.
          </p>
        </div>

        <div className="reveal" ref={listRef}>
          <Carousel label="Featured projects carousel">
            {PROJECTS.map((project) => (
              <article
                key={project.name}
                className="project-card"
                onClick={() => onViewProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onViewProject(project);
                }}
                aria-label={`View project ${project.name}`}
              >
                <div className="img-frame">
                  <img
                    src={project.img}
                    alt={`${project.name} — ${project.category} in ${project.location}`}
                    loading="lazy"
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                  />
                </div>
                <div className="project-overlay">
                  <span className="project-tag">{project.category}</span>
                  <h3>{project.name}</h3>
                  <span className="loc">{project.location}</span>
                  <span className="project-view">View Project →</span>
                </div>
              </article>
            ))}
          </Carousel>
          <p className="sample-note">
            Sample projects — illustrative examples of the studio&apos;s work.
          </p>
        </div>
      </div>
    </section>
  );
}
