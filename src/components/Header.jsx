import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { IconHome, IconPhone } from './Icons';
import { quoteDeskHref } from '../lib/quoteDesk';

const utilityLinks = [
  { href: 'quote', label: 'Online Payment' },
  { to: '/contact', label: 'Customer Care' },
  { to: '/about', label: 'Shifting Process' },
  { to: '/services', label: 'Trucking Cube' },
  { to: '/about', label: 'CSR' },
  { to: '/contact#faq', label: "FAQ's" },
  { to: '/contact', label: 'Beware of Fake' },
  { to: '/about', label: 'Our USPs' },
  { to: '/cities', label: 'Worldwide Presence' },
];

const navLinks = [
  { to: '/about', label: 'Profile' },
  { to: '/about', label: 'Why Movers' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'Shifting Process' },
  { to: '/services/international', label: 'International Moving' },
  { to: '/services/warehousing', label: 'Storage' },
  { to: '/contact', label: 'Contact Us' },
];

function IconPin() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 980) setOpen(false);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <Link to="/" className="utility-home" aria-label="Home" onClick={() => setOpen(false)}>
            <IconHome />
          </Link>
          <div className="utility-links">
            {utilityLinks.map((link) =>
              link.href === 'quote' ? (
                <a key={link.label} href={quoteDeskHref()} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} to={link.to} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="masthead">
        <div className="container masthead-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="Movers home">
            <BrandLogo className="brand-logo-header" alt="" />
          </Link>

          <div className="masthead-tools">
            <a href="tel:18002248800" className="masthead-phone">
              <span className="masthead-icon">
                <IconPhone />
              </span>
              <span>
                <strong>1800 224 8800</strong>
                <small>For all shifting and logistics solutions</small>
              </span>
            </a>

            <Link to="/track" className="masthead-track" onClick={() => setOpen(false)}>
              <span className="masthead-icon">
                <IconPin />
              </span>
              <span>
                <strong>Track Your</strong>
                <small>Consignment</small>
              </span>
            </Link>

            <div className="masthead-locale" aria-label="Region">
              <span className="masthead-flag" aria-hidden="true">
                IN
              </span>
              <span>
                India <span className="masthead-caret" aria-hidden="true" />
              </span>
            </div>

            <div className="masthead-badge" aria-label="Certified operations">
              <strong>GPTW</strong>
              <span>Great Place To Work Certified</span>
            </div>
          </div>
        </div>
      </div>

      <div className="primary-nav">
        <div className="container primary-nav-inner">
          <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink key={`${link.to}-${link.label}`} to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <a href={quoteDeskHref()} className="nav-quote" onClick={() => setOpen(false)}>
              Get Quote
            </a>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
