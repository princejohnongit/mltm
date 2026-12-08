import { useState } from 'react';
import { Compass, ExternalLink, Layers, MapPin, Navigation } from 'lucide-react';
import { MAP_WAYPOINTS, SITE_META } from '../data/moolamattom';
import './InteractiveMap.css';

export default function InteractiveMap() {
  const [selectedId, setSelectedId] = useState('moolamattom');
  const [mapMode, setMapMode] = useState('topo'); // 'topo' | 'osm'

  const activePoint =
    MAP_WAYPOINTS.find((point) => point.id === selectedId) || MAP_WAYPOINTS[0];

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=76.72%2C9.71%2C76.97%2C9.88&layer=mapnik&marker=${SITE_META.coordinates.lat}%2C${SITE_META.coordinates.lng}`;
  const osmDirectUrl = `https://www.openstreetmap.org/?mlat=${SITE_META.coordinates.lat}&mlon=${SITE_META.coordinates.lng}#map=13/${SITE_META.coordinates.lat}/${SITE_META.coordinates.lng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${SITE_META.coordinates.lat},${SITE_META.coordinates.lng}`;

  return (
    <div className="map-card">
      <div className="map-card__toolbar">
        <div className="map-card__heading">
          <Compass size={18} aria-hidden="true" />
          <div>
            <h3 className="map-card__title">Moolamattom Valley &amp; Route Explorer</h3>
            <p className="map-card__coords tabular-nums">
              {SITE_META.coordinates.label} · SH 33 Corridor · PIN {SITE_META.pinCode}
            </p>
          </div>
        </div>

        <div className="map-mode-switch" role="tablist" aria-label="Map view mode">
          <button
            type="button"
            role="tab"
            aria-selected={mapMode === 'topo'}
            className={`map-mode-btn ${mapMode === 'topo' ? 'map-mode-btn--active' : ''}`}
            onClick={() => setMapMode('topo')}
          >
            <Layers size={14} aria-hidden="true" />
            <span>Interactive Topo</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mapMode === 'osm'}
            className={`map-mode-btn ${mapMode === 'osm' ? 'map-mode-btn--active' : ''}`}
            onClick={() => setMapMode('osm')}
          >
            <MapPin size={14} aria-hidden="true" />
            <span>Live Map</span>
          </button>
        </div>
      </div>

      {mapMode === 'topo' ? (
        <div className="topo-layout">
          <div className="topo-canvas-wrap">
            <svg
              viewBox="0 0 100 76"
              className="topo-svg"
              role="img"
              aria-label="Interactive topographic map of Moolamattom and surrounding landmarks"
            >
              <defs>
                <linearGradient id="ghatsBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6EFE7" />
                  <stop offset="55%" stopColor="#D7E6DA" />
                  <stop offset="100%" stopColor="#C1D8C7" />
                </linearGradient>
                <linearGradient id="hillShade" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2B583E" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#132A1E" stopOpacity="0.34" />
                </linearGradient>
              </defs>

              <rect width="100" height="76" fill="url(#ghatsBg)" />

              {/* Subtle topographic contours */}
              <path
                d="M52,0 C57,16 68,20 75,34 C82,48 92,55 100,58 L100,0 Z"
                fill="url(#hillShade)"
              />
              <path
                d="M64,0 C69,14 79,22 86,34 C91,42 96,46 100,48"
                fill="none"
                stroke="#2B583E"
                strokeOpacity="0.22"
                strokeWidth="0.45"
              />
              <path
                d="M74,0 C78,12 85,19 92,28 C96,33 98,37 100,39"
                fill="none"
                stroke="#2B583E"
                strokeOpacity="0.28"
                strokeWidth="0.45"
              />
              <path
                d="M28,0 C34,15 39,26 52,32 C61,36 62,48 60,76"
                fill="none"
                stroke="#2B583E"
                strokeOpacity="0.15"
                strokeWidth="0.4"
                strokeDasharray="1.5 1.2"
              />

              {/* Thodupuzha River & Tailrace Flow */}
              <path
                d="M68,48 Q61,54 56,55 T34,59 T8,62"
                fill="none"
                stroke="#46ABBC"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeOpacity="0.72"
              />
              <path
                d="M68,48 Q61,54 56,55 T34,59 T8,62"
                fill="none"
                stroke="#D1EDF1"
                strokeWidth="0.65"
                strokeLinecap="round"
                strokeDasharray="2.5 2"
              />

              {/* Malankara Reservoir widening */}
              <ellipse cx="33" cy="59" rx="5.5" ry="2.2" fill="#46ABBC" fillOpacity="0.48" />

              {/* SH 33 Highway Corridor */}
              <path
                d="M15,66 Q34,62 56,55 T82,28"
                fill="none"
                stroke="#985E36"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Kanjar to Ilaveezhapoonchira track */}
              <path
                d="M49,57 Q46,40 44,25"
                fill="none"
                stroke="#985E36"
                strokeWidth="0.8"
                strokeDasharray="1.6 1.2"
              />

              {/* Active route highlight from Moolamattom */}
              {activePoint.id !== 'moolamattom' && (
                <line
                  x1="56"
                  y1="55"
                  x2={activePoint.x}
                  y2={activePoint.y}
                  stroke="#196473"
                  strokeWidth="0.9"
                  strokeDasharray="1.4 1"
                />
              )}

              {/* Map Legend Labels */}
              <text x="5" y="7" fontSize="2.7" fill="#3F5347" fontWeight="600">
                WESTERN GHATS · IDUKKI FOOTHILLS
              </text>
              <text x="64" y="69" fontSize="2.4" fill="#196473" fontWeight="600">
                Thodupuzha River →
              </text>
              <text x="20" y="69.5" fontSize="2.3" fill="#774727" fontWeight="600">
                SH 33 Valley Corridor
              </text>
            </svg>

            {/* Accessible Interactive Pin Buttons */}
            {MAP_WAYPOINTS.map((point) => {
              const isSelected = point.id === activePoint.id;
              const isHub = point.id === 'moolamattom';
              return (
                <button
                  key={point.id}
                  type="button"
                  className={`map-pin ${isSelected ? 'map-pin--active' : ''} ${
                    isHub ? 'map-pin--hub' : ''
                  }`}
                  style={{ left: `${point.x}%`, top: `${(point.y / 76) * 100}%` }}
                  onClick={() => setSelectedId(point.id)}
                  aria-pressed={isSelected}
                  aria-label={`${point.name}, ${point.distance}`}
                >
                  <span className="map-pin__dot" aria-hidden="true" />
                  <span className="map-pin__label">{point.name}</span>
                </button>
              );
            })}
          </div>

          <div className="topo-inspector" aria-live="polite">
            <div className="topo-inspector__eyebrow">{activePoint.category}</div>
            <h4 className="topo-inspector__title">{activePoint.name}</h4>
            <p className="topo-inspector__desc">{activePoint.description}</p>

            <dl className="topo-inspector__stats">
              <div>
                <dt>Distance</dt>
                <dd className="tabular-nums">{activePoint.distance}</dd>
              </div>
              <div>
                <dt>Est. Time</dt>
                <dd className="tabular-nums">{activePoint.driveTime}</dd>
              </div>
              <div>
                <dt>Setting</dt>
                <dd>{activePoint.elevation}</dd>
              </div>
            </dl>

            <div className="topo-waypoint-list" aria-label="Quick waypoint selector">
              {MAP_WAYPOINTS.map((point) => (
                <button
                  key={point.id}
                  type="button"
                  className={`waypoint-chip ${
                    point.id === activePoint.id ? 'waypoint-chip--active' : ''
                  }`}
                  onClick={() => setSelectedId(point.id)}
                >
                  {point.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="osm-frame-wrap">
          <iframe
            title="OpenStreetMap view of Moolamattom, Idukki, Kerala"
            src={osmEmbedUrl}
            className="osm-iframe"
            loading="lazy"
          />
          <p className="osm-caption">
            Centered on Moolamattom ({SITE_META.coordinates.label}) in Arakulam Panchayat, Idukki.
            If external map tiles are blocked offline, switch back to <strong>Interactive Topo</strong>.
          </p>
        </div>
      )}

      <div className="map-card__footer">
        <span className="map-card__hint">
          <Navigation size={14} aria-hidden="true" />
          Select any waypoint pin to inspect valley distances and routes.
        </span>
        <div className="map-card__links">
          <a href={osmDirectUrl} target="_blank" rel="noreferrer" className="map-ext-link">
            <span>OpenStreetMap</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a href={googleMapsUrl} target="_blank" rel="noreferrer" className="map-ext-link">
            <span>Google Maps</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
