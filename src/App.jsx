import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Journal from './components/Journal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ArticleModal from './components/ArticleModal';
import { FALLBACK_IMG } from './data';
import { handleAnchorClick, scrollToId } from './scroll';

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

const STRIP_ITEMS = [
  'Residential Design',
  'Commercial Spaces',
  'Modular Kitchens',
  'Furniture & Styling',
  'Space Planning',
  'Renovation',
];

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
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

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close project">
          ✕
        </button>
        <div className="modal-img">
          <img
            src={project.img}
            alt={`${project.name} — ${project.category}`}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMG;
            }}
          />
        </div>
        <div className="modal-body">
          <div className="article-meta">
            <span>{project.category}</span>
            <span>{project.location}</span>
          </div>
          <h3>{project.name}</h3>
          <div className="project-meta-grid">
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
          </div>
          <p>
            A {project.category.toLowerCase()} project by Maison Aurelia in{' '}
            {project.location} — designed around light, proportion and the way
            the space is truly lived in. Natural materials, layered lighting
            and bespoke furniture come together in a calm, timeless composition.
          </p>
          <p>
            Scope: full interior architecture, custom joinery, lighting design
            and complete styling. Delivered end to end by our in-house team.
          </p>
          <a
            href="#contact"
            className="btn btn-gold"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              window.setTimeout(() => scrollToId('contact'), 80);
            }}
          >
            Start a Similar Project <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [article, setArticle] = useState(null);
  const [project, setProject] = useState(null);

  const handleExploreService = useCallback((title) => {
    setSelectedService(title);
  }, []);

  const consumeService = useCallback(() => setSelectedService(null), []);

  return (
    <>
      <ScrollChrome />
      <Navbar />
      <main>
        <Hero />

        <div className="strip" aria-hidden="true">
          <div className="strip-track">
            {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, i) => (
              <span key={i}>
                {item} <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        <About />
        <Services onExplore={handleExploreService} />
        <Projects onViewProject={setProject} />
        <Gallery />
        <Process />
        <Testimonials />
        <Journal onReadArticle={setArticle} />

        <section className="cta-band">
          <div className="bg">
            <img
              src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2000&auto=format&fit=crop"
              alt=""
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMG;
              }}
            />
          </div>
          <div className="container">
            <h2>Your Dream Space Is One Conversation Away</h2>
            <p>
              Book a complimentary consultation and let us show you what your
              home could become.
            </p>
            <a href="#contact" className="btn btn-gold" onClick={(e) => handleAnchorClick(e, 'contact')}>
              Book a Consultation <span className="arrow">→</span>
            </a>
          </div>
        </section>

        <Contact preselectedService={selectedService} onServiceConsumed={consumeService} />
      </main>
      <Footer onExploreService={handleExploreService} />

      <ArticleModal article={article} onClose={() => setArticle(null)} />
      <ProjectModal project={project} onClose={() => setProject(null)} />
    </>
  );
}
