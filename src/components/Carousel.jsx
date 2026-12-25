import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Horizontal carousel: prev/next arrows, native touch swipe, and mouse
 * drag (pointer events). Dragging suppresses the click that would
 * otherwise open a card, so a drag never accidentally opens a modal.
 */
export default function Carousel({ children, label, className = '' }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows]);

  const step = useCallback((dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(':scope > *');
    const w = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  }, []);

  const onPointerDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { x: e.clientX, scroll: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const el = trackRef.current;
    const d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) el.scrollLeft = d.scroll - dx;
  };

  const endDrag = () => {
    drag.current = null;
    // Let the click-suppression flag clear after the click event fires.
    window.setTimeout(() => setDragging(false), 0);
  };

  // Capture-phase click guard: a drag must not open a card.
  const onClickCapture = (e) => {
    if (dragging) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div className={`carousel ${className}`}>
      <div
        className={`carousel-track ${dragging ? 'dragging' : ''}`}
        ref={trackRef}
        role="region"
        aria-label={label}
        onScroll={updateArrows}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        {children}
      </div>
      <div className="carousel-nav">
        <button
          type="button"
          className="carousel-arrow"
          onClick={() => step(-1)}
          disabled={!canPrev}
          aria-label="Previous"
        >
          ←
        </button>
        <button
          type="button"
          className="carousel-arrow"
          onClick={() => step(1)}
          disabled={!canNext}
          aria-label="Next"
        >
          →
        </button>
      </div>
    </div>
  );
}
