import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/moolamattom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-brand__title">{SITE_META.townName}</div>
          <div className="footer-brand__sub">{SITE_META.malayalamSubtitle}</div>
          <p className="footer-brand__desc">
            A calm Western Ghats town in {SITE_META.panchayat}, {SITE_META.taluk} Taluk,{' '}
            {SITE_META.district} District — framed by Nadukani’s misty slopes and clean mountain
            water.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__heading">Explore</h3>
          <ul className="footer-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__heading">Regional Facts</h3>
          <dl className="footer-facts">
            <div>
              <dt>PIN Code</dt>
              <dd className="tabular-nums">{SITE_META.pinCode}</dd>
            </div>
            <div>
              <dt>Coordinates</dt>
              <dd className="tabular-nums">{SITE_META.coordinates.label}</dd>
            </div>
            <div>
              <dt>Time Zone</dt>
              <dd>{SITE_META.timeZoneLabel}</dd>
            </div>
            <div>
              <dt>Gateway</dt>
              <dd>Thodupuzha (~22 km)</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-bottom__copy">
          Moolamattom Community &amp; Regional Showcase · Customizable static template in{' '}
          <code>src/data/moolamattom.js</code>
        </p>
        <a href="#top" className="footer-top-btn">
          <span>Back to top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
