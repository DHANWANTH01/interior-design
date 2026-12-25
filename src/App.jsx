import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { FALLBACK_IMG } from './data';
import { scrollToId } from './scroll';

function ScrollChrome() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <button
        type="button"
        className={`back-to-top ${showTop ? 'show' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>
    </>
  );
}

function ProjectModal({ project, onClose, onEnquire }) {
  const [activeImg, setActiveImg] = useState(null);

  useEffect(() => {
    if (!project) return undefined;
    setActiveImg(project.img);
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
  }, [project, onClose]);

  if (!project) return null;
  const gallery = [project.img, ...(project.gallery || [])].filter(Boolean);

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="modal modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close project">
          ✕
        </button>
        <div className="dossier-hero">
          <img
            src={activeImg || project.img}
            alt={`${project.name} — ${project.category}`}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMG;
            }}
          />
          <div className="dossier-hero-caption">
            <span className="dossier-tag">{project.category}</span>
            <span>{project.location}</span>
          </div>
        </div>
        {gallery.length > 1 && (
          <div className="dossier-thumbs" role="group" aria-label="More photos of this project">
            {gallery.map((src, i) => (
              <button
                key={src + i}
                type="button"
                className={`dossier-thumb ${activeImg === src ? 'active' : ''}`}
                onClick={() => setActiveImg(src)}
                aria-label={`Photo ${i + 1} of ${project.name}`}
              >
                <img
                  src={src.replace('w=1800', 'w=400').replace('w=1200', 'w=400')}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                />
              </button>
            ))}
          </div>
        )}
        <div className="modal-body dossier-body">
          <h3>{project.name}</h3>
          <p className="dossier-loc">{project.location} &middot; {project.style || ''}</p>
          <div className="project-meta-grid">
            <div>
              <div className="label">Location</div>
              <div className="value">{project.location}</div>
            </div>
            <div>
              <div className="label">Style</div>
              <div className="value">{project.style || '—'}</div>
            </div>
            <div>
              <div className="label">Area</div>
              <div className="value">{project.area || '—'}</div>
            </div>
            <div>
              <div className="label">Completed</div>
              <div className="value">{project.year || '—'}</div>
            </div>
            <div>
              <div className="label">Duration</div>
              <div className="value">{project.duration || '—'}</div>
            </div>
            <div>
              <div className="label">Budget</div>
              <div className="value">{project.budget || '—'}</div>
            </div>
          </div>

          <h4 className="dossier-h">The brief</h4>
          <p>
            {project.brief || project.story ||
              `A ${project.category.toLowerCase()} project by Maison Aurelia in ${project.location} — designed around light, proportion and the way the space is truly lived in.`}
          </p>

          {project.scope && (
            <>
              <h4 className="dossier-h">What we did</h4>
              <ul className="dossier-list">
                {project.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {project.materials && (
            <>
              <h4 className="dossier-h">Materials</h4>
              <div className="dossier-chips">
                {project.materials.map((m) => (
                  <span key={m} className="dossier-chip">{m}</span>
                ))}
              </div>
            </>
          )}

          {project.clientQuote && (
            <blockquote className="dossier-quote">
              “{project.clientQuote}”
              <span>{project.clientName || ''}</span>
            </blockquote>
          )}

          <p className="dossier-note">
            All project details shown are illustrative examples of the studio&apos;s work.
          </p>
          <button
            type="button"
            className="btn btn-gold"
            onClick={() => {
              onEnquire(
                `I would like to enquire about a project like ${project.name} — ${project.category} in ${project.location}.`,
              );
              onClose();
              window.setTimeout(() => scrollToId('contact'), 80);
            }}
          >
            Enquire About This Project <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [project, setProject] = useState(null);
  const [enquiryNote, setEnquiryNote] = useState('');

  const handleExploreService = useCallback((title) => {
    setSelectedService(title);
  }, []);

  const consumeService = useCallback(() => setSelectedService(null), []);
  const consumeEnquiry = useCallback(() => setEnquiryNote(''), []);

  return (
    <>
      <ScrollChrome />
      <Navbar />
      <main>
        <Hero />
        <Projects onViewProject={setProject} />
        <Services onExplore={handleExploreService} />
        <About />
        <Process />
        <Testimonials />
        <Contact
          preselectedService={selectedService}
          onServiceConsumed={consumeService}
          prefillMessage={enquiryNote}
          onPrefillConsumed={consumeEnquiry}
        />
      </main>
      <Footer onExploreService={handleExploreService} />

      <ProjectModal
        project={project}
        onClose={() => setProject(null)}
        onEnquire={setEnquiryNote}
      />
    </>
  );
}
