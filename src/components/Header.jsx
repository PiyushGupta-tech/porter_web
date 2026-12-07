import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { IconPhone, IconTruck } from './Icons';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/cities', label: 'Cities' },
  { to: '/about', label: 'About' },
  { to: '/track', label: 'Track' },
  { to: '/contact', label: 'Contact' },
];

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
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>ISO-aligned processes · Insured transit · Pan-India fleet</span>
          <div className="topbar-links">
            <Link to="/track">Track consignment</Link>
            <Link to="/quote">Get quote</Link>
            <a href="tel:18002248800">1800-224-8800</a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="Movers home">
            <span className="brand-mark">
              <IconTruck />
            </span>
            <BrandLogo />
          </Link>

          <nav className={`nav ${open ? 'open' : ''}`} aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <div className="header-phone">
              <span>Need a move today?</span>
              <strong>
                <a href="tel:18002248800">1800-224-8800</a>
              </strong>
            </div>
            <Link to="/quote" className="btn btn-primary" onClick={() => setOpen(false)}>
              <IconPhone /> Book move
            </Link>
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
    </>
  );
}
