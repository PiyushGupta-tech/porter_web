import { Link } from 'react-router-dom';
import AnimatedHero from '../components/AnimatedHero';
import QuoteForm from '../components/QuoteForm';
import Reveal from '../components/Reveal';

export default function Quote() {
  return (
    <>
      <AnimatedHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Get quote' }]}
        title="Get a free relocation quote"
        description="Share a few details. We return a scoped estimate and call to confirm inventory, packing needs, and transit cover."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal variant="scale">
            <div className="panel">
              <QuoteForm />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ marginTop: '1.2rem', textAlign: 'center' }}>
              Prefer to talk? Call{' '}
              <a href="tel:18002248800">
                <strong>1800-224-8800</strong>
              </a>{' '}
              or{' '}
              <Link to="/contact" className="link-arrow">
                visit contact
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
