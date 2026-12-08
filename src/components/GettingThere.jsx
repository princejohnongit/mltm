import { useEffect, useState } from 'react';
import { Clock, MapPin, Navigation, Building2, Car, Train, Plane } from 'lucide-react';
import { QUICK_FACTS, SITE_META, TRAVEL_MODES } from '../data/moolamattom';
import InteractiveMap from './InteractiveMap';
import './GettingThere.css';

const FACT_ICON = {
  pin: MapPin,
  timezone: Clock,
  gateway: Navigation,
  admin: Building2,
};

const MODE_ICON = {
  road: Car,
  rail: Train,
  air: Plane,
};

function formatIstTime(date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: SITE_META.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

export default function GettingThere() {
  const [istTime, setIstTime] = useState(() => formatIstTime(new Date()));

  useEffect(() => {
    const timer = setInterval(() => {
      setIstTime(formatIstTime(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="getting-there" className="section getting-there-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow--earth">Getting There &amp; Quick Facts</span>
          <h2 className="section-title">Practical Essentials for Visiting Moolamattom</h2>
          <p className="section-subtitle">
            Well connected via Thodupuzha (~22 km) along State Highway 33, Moolamattom serves as
            the serene foothill gateway to Idukki’s high ranges.
          </p>
        </div>

        {/* Quick Facts Grid */}
        <div className="facts-grid" aria-label="Local quick facts">
          {QUICK_FACTS.map((fact) => {
            const Icon = FACT_ICON[fact.id] || MapPin;
            return (
              <article key={fact.id} className="fact-card">
                <div className="fact-card__icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <span className="fact-card__label">{fact.label}</span>
                <strong className="fact-card__value tabular-nums">
                  {fact.isLiveClock ? istTime : fact.value}
                </strong>
                <span className="fact-card__note">
                  {fact.isLiveClock ? `${SITE_META.timeZoneLabel} · Live` : fact.note}
                </span>
              </article>
            );
          })}
        </div>

        {/* Travel Modes */}
        <div className="travel-modes">
          {TRAVEL_MODES.map((item) => {
            const Icon = MODE_ICON[item.id] || Car;
            return (
              <article key={item.id} className="travel-card">
                <div className="travel-card__header">
                  <span className="travel-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="travel-card__title">{item.mode}</h3>
                    <p className="travel-card__summary">{item.summary}</p>
                  </div>
                </div>
                <p className="travel-card__desc">{item.description}</p>
              </article>
            );
          })}
        </div>

        {/* Interactive Valley Map */}
        <div className="map-wrapper">
          <InteractiveMap />
        </div>
      </div>
    </section>
  );
}
