import { ArrowDownRight, Compass, MapPin, Info } from 'lucide-react';
import { HERO_CONTENT } from '../data/moolamattom';
import ResponsiveImage from './ResponsiveImage';
import './Hero.css';

const ICON_BY_HREF = {
  '#highlights': Compass,
  '#getting-there': MapPin,
  '#about': Info,
};

export default function Hero() {
  return (
    <section id="top" className="hero" aria-label="Moolamattom overview">
      <div className="hero__media" aria-hidden="true">
        <ResponsiveImage
          src={HERO_CONTENT.image}
          fallbackSrc={HERO_CONTENT.fallbackImage}
          alt={HERO_CONTENT.imageAlt}
          className="hero__img"
          loading="eager"
          decoding="sync"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <div className="hero__copy">
          <span className="hero__eyebrow">{HERO_CONTENT.eyebrow}</span>
          <h1 className="hero__title">{HERO_CONTENT.headline}</h1>
          <p className="hero__subtitle">{HERO_CONTENT.subtitle}</p>

          <div className="hero__actions">
            {HERO_CONTENT.ctaButtons.map((btn) => {
              const Icon = ICON_BY_HREF[btn.href] || ArrowDownRight;
              return (
                <a
                  key={btn.href}
                  href={btn.href}
                  className={`btn btn--${btn.variant}`}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{btn.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <dl className="hero__metrics" aria-label="Key regional indicators">
          {HERO_CONTENT.metrics.map((item) => (
            <div key={item.label} className="hero__metric">
              <dt>{item.label}</dt>
              <dd className="tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
