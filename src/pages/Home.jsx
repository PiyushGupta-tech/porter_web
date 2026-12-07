import { Link } from 'react-router-dom';
import QuoteForm from '../components/QuoteForm';
import Reveal from '../components/Reveal';
import ServiceExplorer from '../components/ServiceExplorer';
import { ServiceIcon } from '../components/Icons';
import { advantages, cities, faqs, testimonials } from '../data/testimonials';
import { assurances, processSteps, services, stats } from '../data/services';

const featured = services.slice(0, 4);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=80"
            alt=""
          />
        </div>
        <div className="container hero-content">
          <div className="eyebrow hero-eyebrow">Packers & relocation · India</div>
          <h1 className="hero-title">
            Moves that arrive <em>intact</em>
          </h1>
          <p className="hero-lead">
            <strong>Movers</strong> plans, packs, and delivers household and corporate consignments with{' '}
            <em>live tracking</em> and <em>insured transit</em>—without the mystery fees.
          </p>
          <div className="hero-actions">
            <Link to="/quote" className="btn btn-primary">
              Get free quote
            </Link>
            <Link to="/services" className="btn btn-light">
              Explore services
            </Link>
          </div>
          <div className="hero-trust">
            <span>
              <strong>420+</strong> cities
            </span>
            <span>
              <strong>95k</strong> completed moves
            </span>
            <span>
              <strong>1,200+</strong> GPS vehicles
            </span>
          </div>
        </div>
      </section>

      <div className="container service-strip">
        <div className="panel service-strip-grid">
          {featured.map((service, index) => (
            <Reveal key={service.id} delay={index * 70} variant="scale">
              <Link to={`/services/${service.id}`} className="service-chip">
                <span className="service-chip-icon">
                  <ServiceIcon name={service.icon} />
                </span>
                <span>
                  <strong>{service.title}</strong>
                  <span>Learn more</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <ServiceExplorer />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container stats-row">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80} variant="up">
              <div className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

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

      <section className="section process-section">
        <div className="process-glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="process-intro">
            <div className="eyebrow" style={{ color: 'var(--accent)' }}>
              Move playbook
            </div>
            <div className="process-intro-row">
              <h2>
                How a Movers move <em>works</em>
              </h2>
              <p>Four steps from first call to final placement—no black boxes in between.</p>
            </div>
          </Reveal>

          <div className="process-shell">
            <div className="process-rail" aria-hidden="true" />
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <Reveal key={step.step} delay={index * 90} variant="up">
                  <article className="process-card">
                    <div className="process-card-top">
                      <span className="process-dot" aria-hidden="true" />
                      <span className="step">{step.step}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    {index < processSteps.length - 1 && (
                      <span className="process-next" aria-hidden="true">
                        Next
                      </span>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section estimate-section">
        <div className="estimate-glow" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <div className="estimate-shell quote-banner">
              <div className="quote-banner-copy">
                <div className="eyebrow" style={{ color: 'var(--accent)' }}>
                  Instant estimate
                </div>
                <h2>
                  Tell us the route. We handle the <em>rest</em>.
                </h2>
                <p>
                  Share origin, destination, and a rough inventory. A coordinator confirms inclusions and locks a
                  slot—usually within half an hour on business days.
                </p>
                <ul className="estimate-points">
                  <li>Fixed-scope reply</li>
                  <li>No mystery fees</li>
                  <li>Live tracking ID</li>
                </ul>
                <a href="tel:18002248800" className="estimate-call">
                  <span className="estimate-call-pulse" aria-hidden="true" />
                  Or call 1800-224-8800
                </a>
              </div>
              <div className="estimate-form-wrap">
                <div className="estimate-form-label">
                  <span>Quote desk</span>
                  <strong>Avg reply · 30 min</strong>
                </div>
                <QuoteForm compact />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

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
              <Link to="/quote">Get a free quote</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
