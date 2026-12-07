import { Link } from 'react-router-dom';
import AnimatedHero from '../components/AnimatedHero';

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
        <Link to="/quote" className="btn btn-ghost">
          Get quote
        </Link>
      </div>
    </AnimatedHero>
  );
}
