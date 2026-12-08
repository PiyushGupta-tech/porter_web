import { Link } from 'react-router-dom';
import AnimatedHero from '../components/AnimatedHero';
import { quoteDeskHref } from '../lib/quoteDesk';

export default function NotFound() {
  return (
    <AnimatedHero
      align="center"
      title="Page not found"
      description="That route doesn’t exist. Head home or request a quote instead."
    >
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-primary">
          Go home
        </Link>
        <a href={quoteDeskHref()} className="btn btn-ghost">
          Get quote
        </a>
      </div>
    </AnimatedHero>
  );
}
