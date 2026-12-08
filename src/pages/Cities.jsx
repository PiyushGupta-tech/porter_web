import AnimatedHero from '../components/AnimatedHero';
import Reveal from '../components/Reveal';
import { cities } from '../data/testimonials';
import { quoteDeskHref } from '../lib/quoteDesk';

export default function Cities() {
  return (
    <>
      <AnimatedHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Cities' }]}
        title="City corridors we run every week"
        description="Movers covers 420+ cities. These hubs handle the highest volume of household and corporate moves."
      />

      <section className="section corridors-section" style={{ paddingTop: 0 }}>
        <div className="corridors-glow" aria-hidden="true" />
        <div className="container">
          <div className="corridors-shell">
            <div className="cities-grid">
              {cities.map((city, index) => (
                <Reveal key={city.name} delay={index * 45} variant="scale">
                  <div className="city-card">
                    <span className="city-card-top">
                      <span className="city-pin" aria-hidden="true" />
                      <span className="city-index">{String(index + 1).padStart(2, '0')}</span>
                    </span>
                    <strong>{city.name}</strong>
                    <span className="city-region">{city.region}</span>
                    <span className="city-moves">
                      <em>{city.moves}</em> completed moves
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120} variant="up">
            <div className="panel quote-banner" style={{ marginTop: '2rem' }}>
              <div className="quote-banner-copy">
                <h2>Don’t see your city?</h2>
                <p>
                  Part-load and full-truck options still run on most state highways. Share your pin codes and we’ll confirm
                  coverage.
                </p>
              </div>
              <div style={{ display: 'grid', placeItems: 'center', padding: '1.5rem' }}>
                <a href={quoteDeskHref()} className="btn btn-primary">
                  Check coverage & quote
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
