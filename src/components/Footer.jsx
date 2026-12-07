import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import Reveal from './Reveal';
import { IconTruck } from './Icons';

export default function Footer() {
  return (
    <>
      <Reveal variant="up">
        <section className="cta-band">
          <div className="container cta-band-inner">
            <div>
              <h2>Ready to shift without the scramble?</h2>
              <p>Share your route. We return a clear quote and a dedicated move coordinator.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link to="/quote" className="btn btn-light">
                Get free quote
              </Link>
              <a href="tel:18002248800" className="btn btn-ghost" style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#fff' }}>
                Call 1800-224-8800
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      <footer className="footer">
        <div className="container footer-grid">
          <Reveal variant="up">
            <div className="brand">
              <span className="brand-mark">
                <IconTruck />
              </span>
              <BrandLogo className="brand-wordmark-light" />
            </div>
            <p>
              Home, office, vehicle, and overseas relocation with GPS tracking, trained crews, and same-day claims support.
            </p>
          </Reveal>

          <Reveal delay={60} variant="up">
            <h3>Explore</h3>
            <div className="footer-links">
              <Link to="/services">Services</Link>
              <Link to="/cities">Cities</Link>
              <Link to="/about">About</Link>
              <Link to="/track">Track</Link>
            </div>
          </Reveal>

          <Reveal delay={120} variant="up">
            <h3>Help</h3>
            <div className="footer-links">
              <Link to="/quote">Get a quote</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/contact#faq">FAQs</Link>
              <a href="mailto:hello@movers.example">hello@movers.example</a>
            </div>
          </Reveal>

          <Reveal delay={180} variant="up">
            <h3>Visit</h3>
            <p>
              Movers Logistics Hub<br />
              Plot 42, Sector 18<br />
              Gurugram, Haryana 122015
            </p>
          </Reveal>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Movers. All rights reserved.</span>
          <span>Fictional demo brand — not affiliated with any existing packers company.</span>
        </div>
      </footer>
    </>
  );
}
