import { useEffect } from 'react';
import { FALLBACK_IMG } from '../data';

export default function ArticleModal({ article, onClose }) {
  useEffect(() => {
    // BUG FIX (scroll): this component is always mounted, so the lock must
    // only run while an article is actually open. Previously the effect
    // set body overflow to 'hidden' on mount and never restored it, which
    // made the whole page unscrollable from load.
    if (!article) return undefined;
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
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close article">
          ✕
        </button>
        <div className="modal-img">
          <img
            src={article.img}
            alt={article.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMG;
            }}
          />
        </div>
        <div className="modal-body">
          <div className="article-meta">
            <span>{article.category}</span>
            <span>{article.date}</span>
            <span>{article.readTime}</span>
          </div>
          <h3>{article.title}</h3>
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <button className="btn btn-dark" onClick={onClose}>
            Close Article
          </button>
        </div>
      </div>
    </div>
  );
}
