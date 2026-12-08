import { useEffect, useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/moolamattom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <a
          href="#top"
          className="brand"
          onClick={() => setMenuOpen(false)}
          aria-label="Moolamattom home"
        >
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="10" fill="currentColor" fillOpacity="0.12" />
              <path
                d="M5 23 L14.5 11 L21.5 19.5 L26 14 L31 23"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 27.5 Q11.5 24 18 27.5 T31 27.5"
                stroke="#46ABBC"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__name">{SITE_META.townName}</span>
            <span className="brand__sub">Idukki · PIN {SITE_META.pinCode}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`desktop-nav__link ${
                activeId === item.id ? 'desktop-nav__link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href="#getting-there" className="header-pin-pill">
            <MapPin size={14} aria-hidden="true" />
            <span className="tabular-nums">PIN {SITE_META.pinCode}</span>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-drawer">
          <nav className="container mobile-drawer__nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-drawer__link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#getting-there"
              className="btn btn--primary mobile-drawer__cta"
              onClick={() => setMenuOpen(false)}
            >
              <MapPin size={16} aria-hidden="true" />
              Getting There &amp; Quick Facts
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
