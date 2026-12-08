import { useEffect, useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/moolamattom';
import ResponsiveImage from './ResponsiveImage';
import './Gallery.css';

const CATEGORIES = ['All', 'Hills & Mist', 'Water & Power', 'Monsoon Green'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, items.length]);

  return (
    <section id="gallery" className="section section--mist gallery-section">
      <div className="container">
        <div className="highlights-top">
          <div className="section-header">
            <span className="eyebrow">Photo Gallery</span>
            <h2 className="section-title">Frames of Mist, Monsoon &amp; Mountain Water</h2>
            <p className="section-subtitle">
              Visual glimpses of Moolamattom’s valley horizons, clean river courses, and lush
              Western Ghats slopes. Click any image to inspect full screen.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter gallery photos">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                className={`filter-pill ${filter === category ? 'filter-pill--active' : ''}`}
                onClick={() => {
                  setFilter(category);
                  setLightboxIndex(null);
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile ${
                item.span === 'wide' && filter === 'All' ? 'gallery-tile--wide' : ''
              }`}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <ResponsiveImage
                src={item.image}
                fallbackSrc={item.fallbackImage}
                alt={item.title}
                className="gallery-tile__img"
              />
              <div className="gallery-tile__overlay">
                <div className="gallery-tile__meta">
                  <span className="gallery-tile__loc">
                    <MapPin size={12} aria-hidden="true" />
                    {item.location}
                  </span>
                  <h3 className="gallery-tile__title">{item.title}</h3>
                </div>
                <span className="gallery-tile__zoom" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>

            <div className="lightbox__media">
              <ResponsiveImage
                src={activeItem.image}
                fallbackSrc={activeItem.fallbackImage}
                alt={activeItem.title}
                className="lightbox__img"
                loading="eager"
              />
            </div>

            <div className="lightbox__footer">
              <div>
                <span className="lightbox__category">{activeItem.location}</span>
                <h3 className="lightbox__title">{activeItem.title}</h3>
                <p className="lightbox__caption">{activeItem.caption}</p>
              </div>
              <div className="lightbox__nav">
                <button
                  type="button"
                  className="lightbox__nav-btn"
                  aria-label="Previous photo"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="lightbox__counter tabular-nums">
                  {lightboxIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  className="lightbox__nav-btn"
                  aria-label="Next photo"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % items.length)}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
