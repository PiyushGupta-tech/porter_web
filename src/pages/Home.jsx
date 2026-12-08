import { Link, useSearchParams } from 'react-router-dom';
import HomeHero from '../components/HomeHero';
import QuoteDesk from '../components/QuoteDesk';
import Reveal from '../components/Reveal';
import ProcessPlaybook from '../components/ProcessPlaybook';
import ServiceExplorer from '../components/ServiceExplorer';
import TrustSignals from '../components/TrustSignals';
import { advantages, cities, faqs, testimonials } from '../data/testimonials';
import { assurances } from '../data/services';
import { quoteDeskHref } from '../lib/quoteDesk';

export default function Home() {
  const [searchParams] = useSearchParams();
  const quoteService = searchParams.get('service') || 'default';

  return (
    <>
      <HomeHero />

      <QuoteDesk key={quoteService} initialService={searchParams.get('service')} />

      <TrustSignals />

      <section className="section solution-section">
        <div className="container">
          <Reveal className="solution-intro">
            <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
              Assured moving
            </div>
            <h2>
              A moving solution that <em>assures</em>
            </h2>
          </Reveal>

          <div className="solution-grid">
            <Reveal variant="left">
              <article className="solution-card">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                  alt="Crew carefully packing household items"
                  loading="lazy"
                />
                <div className="solution-caption">
                  <strong>Convenience</strong>
                  <span>One coordinator, clear scope, and door-to-door timing that fits your day.</span>
                </div>
              </article>
            </Reveal>
            <Reveal delay={90} variant="right">
              <article className="solution-card">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                  alt="Secured cargo bay prepared for transit"
                  loading="lazy"
                />
                <div className="solution-caption">
                  <strong>Safety &amp; Security</strong>
                  <span>Lashing, sealed loads, GPS checkpoints, and same-day claims support.</span>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section spotlight-section">
        <div className="container">
          <Reveal>
            <article className="spotlight-banner">
              <img
                src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1600&q=80"
                alt="Movers crew packing a household move"
                loading="lazy"
              />
              <div className="spotlight-card">
                <div className="eyebrow" style={{ color: '#ffd0d0' }}>
                  Household lane
                </div>
                <h2>Household Shifting</h2>
                <p>
                  End-to-end home relocation with room-wise packing, insured transit, and live tracking—so move-in day feels
                  planned, not chaotic.
                </p>
                <ul className="spotlight-checks">
                  <li>On-time delivery windows</li>
                  <li>Dedicated move coordinator</li>
                  <li>Pan-India corridor coverage</li>
                  <li>Insured transit protection</li>
                </ul>
                <Link to="/services/home-relocation" className="btn spotlight-btn">
                  View more
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <ServiceExplorer />

      <section className="section assurance-section">
        <div className="container">
          <Reveal className="section-head assurance-head">
            <div>
              <div className="eyebrow" style={{ color: 'var(--accent)' }}>
                The Movers promise
              </div>
              <h2>A move built to hold</h2>
            </div>
            <p>
              Four standards we lock into every booking—so packing, transit, and delivery feel deliberate, not improvised.
            </p>
          </Reveal>

          <div className="assurance-grid">
            {assurances.map((item, index) => (
              <Reveal key={item.id} delay={index * 90} variant={index % 2 === 0 ? 'up' : 'scale'}>
                <article className="assurance-card">
                  <img src={item.image} alt="" loading="lazy" />
                  <div className="assurance-overlay">
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="why-glow" aria-hidden="true" />
        <div className="container">
          <div className="why-shell split">
            <Reveal variant="left">
              <div className="split-media why-media">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                  alt="Movers crew preparing a household move"
                  loading="lazy"
                />
                <div className="why-media-badge">
                  <strong>Live ops</strong>
                  <span>Scope locked before wheels roll</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100} variant="right">
              <div className="split-copy why-copy">
                <div className="eyebrow" style={{ color: 'var(--accent)' }}>
                  Why Movers
                </div>
                <h2>
                  Clear scope. Careful hands. <em>Live</em> updates.
                </h2>
                <p>
                  We built Movers for people tired of vague estimates and radio-silent drivers. Every booking gets a
                  written scope, labelled inventory, and a tracking ID before the truck leaves the bay.
                </p>
                <ul className="why-list">
                  {advantages.map((item, index) => (
                    <li key={item.title}>
                      <span className="why-list-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="why-list-body">
                        <strong>{item.title}</strong>
                        <span>{item.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <Link to="/about" className="btn btn-primary">
                  Our story
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ProcessPlaybook />

      <section className="section voices-section">
        <div className="voices-glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="voices-intro">
            <div className="eyebrow" style={{ color: 'var(--accent)' }}>
              Field notes
            </div>
            <div className="voices-intro-row">
              <h2>
                What customers say after the <em>unpack</em>
              </h2>
              <p>Straight feedback from recent household and corporate moves—after the boxes are open.</p>
            </div>
          </Reveal>

          <div className="voices-shell">
            <div className="testimonials-grid">
              {testimonials.map((item, index) => {
                const initials = item.name
                  .split(' ')
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join('')
                  .toUpperCase();

                return (
                  <Reveal key={item.id} delay={index * 70} variant={index % 2 === 0 ? 'left' : 'right'}>
                    <article className="testimonial-card">
                      <div className="testimonial-top">
                        <span className="testimonial-mark" aria-hidden="true">
                          ”
                        </span>
                        <span className="testimonial-index">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <p>{item.quote}</p>
                      <div className="testimonial-footer">
                        <span className="testimonial-avatar" aria-hidden="true">
                          {initials}
                        </span>
                        <div className="testimonial-meta">
                          <strong>{item.name}</strong>
                          <span>{item.role}</span>
                        </div>
                        <span className="testimonial-route">{item.move}</span>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section corridors-section">
        <div className="corridors-glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="corridors-intro">
            <div className="eyebrow" style={{ color: 'var(--accent)' }}>
              Route map
            </div>
            <div className="corridors-intro-row">
              <h2>
                Popular <em>corridors</em>
              </h2>
              <div className="corridors-intro-copy">
                <p>High-volume hubs we run every week—live fleet, fixed scope, and familiar crews.</p>
                <Link to="/cities" className="corridors-link">
                  View all cities
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="corridors-shell">
            <div className="cities-grid">
              {cities.slice(0, 8).map((city, index) => (
                <Reveal key={city.name} delay={index * 50} variant="scale">
                  <Link to="/cities" className="city-card">
                    <span className="city-card-top">
                      <span className="city-pin" aria-hidden="true" />
                      <span className="city-index">{String(index + 1).padStart(2, '0')}</span>
                    </span>
                    <strong>{city.name}</strong>
                    <span className="city-region">{city.region}</span>
                    <span className="city-moves">
                      <em>{city.moves}</em> moves
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="faq-glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="faq-intro">
            <div className="eyebrow" style={{ color: 'var(--accent)' }}>
              Clarity desk
            </div>
            <div className="faq-intro-row">
              <h2>
                Questions before you <em>book</em>
              </h2>
              <p>Quick answers on quotes, insurance, and tracking—straight answers, no sales fog.</p>
            </div>
          </Reveal>

          <div className="faq-shell">
            <div className="faq-list">
              {faqs.slice(0, 4).map((item, index) => (
                <Reveal key={item.q} delay={index * 60}>
                  <details className="faq-item">
                    <summary>
                      <span className="faq-index">{String(index + 1).padStart(2, '0')}</span>
                      <span className="faq-question">{item.q}</span>
                      <span className="faq-toggle" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  </details>
                </Reveal>
              ))}
            </div>
            <div className="faq-footnote">
              <span>Still deciding?</span>
              <a href="tel:18002248800">Call 1800-224-8800</a>
              <span className="faq-footnote-sep">or</span>
              <a href={quoteDeskHref()}>Get a free quote</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
