import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { quoteDeskHref } from '../lib/quoteDesk';

const stats = [
  { value: 420, suffix: '+', label: 'cities' },
  { value: 95, suffix: 'k', label: 'completed moves' },
  { value: 1200, suffix: '+', label: 'GPS vehicles' },
];

const pills = [
  { label: 'Live tracking', detail: 'Checkpoint SMS + ETA' },
  { label: 'Insured transit', detail: 'Cover before wheels roll' },
  { label: 'Fixed-scope quote', detail: 'No mystery labour fees' },
];

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useCountUp(target, active, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active || prefersReducedMotion()) return undefined;

    let frame = 0;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, duration, target]);

  if (!active) return 0;
  if (prefersReducedMotion()) return target;
  return value;
}

function StatChip({ value, suffix, label, active }) {
  const counted = useCountUp(value, active);
  return (
    <span className="hero-trust-chip">
      <strong>
        {counted.toLocaleString('en-IN')}
        {suffix}
      </strong>{' '}
      {label}
    </span>
  );
}

export default function HomeHero() {
  const mediaRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 40);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    function onScroll() {
      const node = mediaRef.current;
      if (!node) return;
      const offset = Math.min(80, window.scrollY * 0.18);
      node.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className={`hero home-hero ${ready ? 'is-ready' : ''}`}>
      <div className="hero-media" aria-hidden="true">
        <img
          ref={mediaRef}
          src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1800&q=80"
          alt=""
        />
        <div className="hero-sheen" />
      </div>

      <div className="container hero-content">
        <div className="eyebrow hero-eyebrow hero-anim" style={{ '--d': '0ms' }}>
          Packers & relocation · India
        </div>

        <h1 className="hero-title hero-anim" style={{ '--d': '80ms' }}>
          Moves that arrive <em>intact</em>
        </h1>

        <p className="hero-lead hero-anim" style={{ '--d': '160ms' }}>
          <strong>Movers</strong> plans, packs, and delivers household and corporate consignments with{' '}
          <em>live tracking</em> and <em>insured transit</em>—without the mystery fees.
        </p>

        <div className="hero-actions hero-anim" style={{ '--d': '240ms' }}>
          <a href={quoteDeskHref()} className="btn btn-primary hero-cta-primary">
            Get free quote
          </a>
          <Link to="/services" className="btn btn-light hero-cta-secondary">
            Explore services
          </Link>
        </div>

        <div className="hero-feature-row hero-anim" style={{ '--d': '320ms' }}>
          {pills.map((pill) => (
            <div key={pill.label} className="hero-feature-pill">
              <strong>{pill.label}</strong>
              <span>{pill.detail}</span>
            </div>
          ))}
        </div>

        <div className="hero-trust hero-anim" style={{ '--d': '400ms' }}>
          {stats.map((stat) => (
            <StatChip key={stat.label} {...stat} active={ready} />
          ))}
        </div>
      </div>
    </section>
  );
}
