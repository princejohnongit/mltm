import { useState } from 'react';
import { Zap, Mountain, Waves, MapPin, Info } from 'lucide-react';
import { HIGHLIGHTS_CONTENT } from '../data/moolamattom';
import ResponsiveImage from './ResponsiveImage';
import './Highlights.css';

const CATEGORY_ICON = {
  'Hydro & Engineering': Zap,
  'Hills & Vistas': Mountain,
  'River & Nature': Waves,
};

export default function Highlights() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState('hydro-station');

  const visibleItems =
    selectedCategory === 'All'
      ? HIGHLIGHTS_CONTENT.items
      : HIGHLIGHTS_CONTENT.items.filter((item) => item.category === selectedCategory);

  return (
    <section id="highlights" className="section section--mist highlights-section">
      <div className="container">
        <div className="highlights-top">
          <div className="section-header">
            <span className="eyebrow eyebrow--water">{HIGHLIGHTS_CONTENT.eyebrow}</span>
            <h2 className="section-title">{HIGHLIGHTS_CONTENT.title}</h2>
            <p className="section-subtitle">{HIGHLIGHTS_CONTENT.subtitle}</p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter highlights by category">
            {HIGHLIGHTS_CONTENT.categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="highlights-grid">
          {visibleItems.map((item) => {
            const Icon = CATEGORY_ICON[item.category] || Mountain;
            const isExpanded = expandedId === item.id;
            const isFeatured = item.featured && selectedCategory === 'All';

            return (
              <article
                key={item.id}
                className={`highlight-card ${isFeatured ? 'highlight-card--featured' : ''}`}
              >
                <div className="highlight-card__media">
                  <ResponsiveImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.imageAlt}
                    className="highlight-card__img"
                  />
                  <span className="highlight-card__badge">
                    <Icon size={14} aria-hidden="true" />
                    <span>{item.badge}</span>
                  </span>
                </div>

                <div className="highlight-card__body">
                  <div className="highlight-card__meta">
                    <span className="highlight-card__category">{item.category}</span>
                    <span className="highlight-card__distance">
                      <MapPin size={13} aria-hidden="true" />
                      {item.distance}
                    </span>
                  </div>

                  <h3 className="highlight-card__title">{item.title}</h3>
                  <p className="highlight-card__summary">{item.summary}</p>

                  {isExpanded && (
                    <div className="highlight-card__details">
                      <p>{item.details}</p>
                      <p className="highlight-card__note">
                        <Info size={14} aria-hidden="true" />
                        <span>{item.accessNote}</span>
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    className="highlight-card__toggle"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  >
                    {isExpanded ? 'Hide local notes' : 'Read local details'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
