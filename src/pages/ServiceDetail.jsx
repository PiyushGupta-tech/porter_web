import { Navigate, useParams } from 'react-router-dom';
import AnimatedHero from '../components/AnimatedHero';
import Reveal from '../components/Reveal';
import { ServiceIcon } from '../components/Icons';
import { services } from '../data/services';
import { quoteDeskHref } from '../lib/quoteDesk';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const service = services.find((item) => item.id === serviceId);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <AnimatedHero
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        title={
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.85rem' }}>
            <span className="service-chip-icon">
              <ServiceIcon name={service.icon} />
            </span>
            {service.title}
          </span>
        }
        description={service.description}
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split">
          <Reveal variant="left">
            <div className="split-media">
              <img src={service.image} alt="" />
            </div>
          </Reveal>
          <Reveal delay={100} variant="right">
            <div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>What’s included</h2>
              <ul className="checklist">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <div className="advantages-grid">
                <div className="advantage-card">
                  <h3>Survey first</h3>
                  <p>Video or on-site survey for larger inventories so the quote stays fixed.</p>
                </div>
                <div className="advantage-card">
                  <h3>Named coordinator</h3>
                  <p>One contact from packing day through final placement and claims.</p>
                </div>
              </div>
              <div style={{ marginTop: '1.4rem' }}>
                <a href={quoteDeskHref(service.id)} className="btn btn-primary">
                  Get a quote for this service
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal variant="up">
          <div className="container panel quote-banner">
            <div className="quote-banner-copy">
              <h2>Book {service.title.toLowerCase()}</h2>
              <p>Tell us your cities and preferred date. We’ll confirm crew size and transit cover.</p>
            </div>
            <a href={quoteDeskHref(service.id)} className="btn btn-primary">
              Open quote desk
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
