import { useMemo, useState } from 'react';
import { useReveal } from '../hooks';
import { PROJECTS, PROJECT_FILTERS, FALLBACK_IMG } from '../data';

export default function Projects({ onViewProject }) {
  const [filter, setFilter] = useState('All');
  const headRef = useReveal();
  const gridRef = useReveal();

  const visible = useMemo(
    () => (filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-head center reveal" ref={headRef}>
          <span className="eyebrow centered">Selected Work</span>
          <h2 className="section-title">
            Featured <em>Projects</em>
          </h2>
          <p className="section-sub">
            A selection of homes, hotels and workspaces we have designed and
            delivered — each one shaped around the people who live and work
            there.
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid reveal" ref={gridRef} key={filter}>
          {visible.map((project) => (
            <article
              key={project.name}
              className={`project-card ${project.span}`}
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
