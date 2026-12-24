import { useReveal } from '../hooks';
import { GALLERY, FALLBACK_IMG } from '../data';

export default function Gallery() {
  const headRef = useReveal();
  const masonryRef = useReveal();

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="section-head center reveal" ref={headRef}>
          <span className="eyebrow centered">Design Gallery</span>
          <h2 className="section-title">
            Details, Textures &amp; <em>Quiet Moments</em>
          </h2>
          <p className="section-sub">
            Furniture, light, art and architecture — the small decisions that
            make a room feel extraordinary.
          </p>
        </div>

        <div className="masonry reveal" ref={masonryRef}>
          {GALLERY.map((item) => (
            <figure
              className="masonry-item"
              key={item.caption}
              style={{ margin: '0 0 24px' }}
            >
              <img
                src={item.img}
                alt={item.caption}
                loading="lazy"
                style={{ height: `${item.h}px`, objectFit: 'cover' }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMG;
                }}
              />
              <figcaption className="masonry-caption">{item.caption}</figcaption>
              <div className="gallery-caption-bar">
                <div className="cap">{item.caption}</div>
                <div className="cat">{item.category}</div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
