import { useReveal } from '../hooks';
import { ARTICLES, FALLBACK_IMG } from '../data';

export default function Journal({ onReadArticle }) {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="section journal" id="journal">
      <div className="container">
        <div className="section-head center reveal" ref={headRef}>
          <span className="eyebrow centered">Journal &amp; Inspiration</span>
          <h2 className="section-title">
            Notes from the <em>Studio</em>
          </h2>
          <p className="section-sub">
            Ideas, guides and observations from our designers — written for
            anyone who loves a beautiful home.
          </p>
        </div>

        <div className="journal-grid reveal" ref={gridRef}>
          {ARTICLES.map((article) => (
            <article className="article-card" key={article.title}>
              <div className="img-frame">
                <img
                  src={article.img}
                  alt={article.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                />
              </div>
              <div className="article-body">
                <div className="article-meta">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                {article.learn && (
                  <p className="article-learn">
                    <strong>What you’ll learn: </strong>
                    {article.learn.replace(/^What you’ll learn: /, '')}
                  </p>
                )}
                <div>
                  <button className="text-link dark" onClick={() => onReadArticle(article)}>
                    Read More <span>→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
