import { Mountain, Route, CloudRain } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/moolamattom';
import ResponsiveImage from './ResponsiveImage';
import './About.css';

const PILLAR_ICONS = {
  setting: Mountain,
  gateway: Route,
  seasons: CloudRain,
};

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="eyebrow">{ABOUT_CONTENT.eyebrow}</span>
          <h2 className="section-title">{ABOUT_CONTENT.title}</h2>
          <p className="about-lead">{ABOUT_CONTENT.lead}</p>

          {ABOUT_CONTENT.paragraphs.map((text, index) => (
            <p key={index} className="about-paragraph">
              {text}
            </p>
          ))}

          <div className="about-pillars">
            {ABOUT_CONTENT.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Mountain;
              return (
                <article key={pillar.id} className="pillar-card">
                  <div className="pillar-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="pillar-card__title">{pillar.title}</h3>
                    <p className="pillar-card__detail">{pillar.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <figure className="about-visual">
          <div className="about-visual__frame">
            <ResponsiveImage
              src={ABOUT_CONTENT.image}
              fallbackSrc={ABOUT_CONTENT.fallbackImage}
              alt={ABOUT_CONTENT.imageAlt}
              className="about-visual__img"
            />
          </div>
          <figcaption className="about-visual__caption">
            <span className="about-visual__dot" aria-hidden="true" />
            <span>{ABOUT_CONTENT.imageBadge}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
