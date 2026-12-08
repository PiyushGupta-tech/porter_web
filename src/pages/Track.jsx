import { useMemo, useState } from 'react';
import AnimatedHero from '../components/AnimatedHero';
import Reveal from '../components/Reveal';

const DEMO_SHIPMENTS = {
  MV24001842: {
    status: 'In transit',
    from: 'Bengaluru',
    to: 'Pune',
    eta: '12 Mar, 4:00 PM',
    vehicle: 'MH-09-4421',
    timeline: [
      { title: 'Picked up', detail: 'Whitefield warehouse · 10 Mar, 9:40 AM' },
      { title: 'Hub crossed', detail: 'Hubli checkpoint · 11 Mar, 2:15 PM' },
      { title: 'On route', detail: 'Approaching Pune ring road · Live' },
    ],
  },
  MV24001905: {
    status: 'Out for delivery',
    from: 'Delhi NCR',
    to: 'Jaipur',
    eta: 'Today, 6:30 PM',
    vehicle: 'RJ-14-1188',
    timeline: [
      { title: 'Packed & loaded', detail: 'Gurugram bay 3 · Yesterday, 5:10 PM' },
      { title: 'Departed origin', detail: 'NH-48 · Yesterday, 6:05 PM' },
      { title: 'Out for delivery', detail: 'Jaipur city crew assigned · Today' },
    ],
  },
};

export default function Track() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [error, setError] = useState('');

  const result = useMemo(() => {
    if (!submitted) return null;
    return DEMO_SHIPMENTS[submitted.toUpperCase()] || null;
  }, [submitted]);

  function handleSubmit(event) {
    event.preventDefault();
    const id = query.trim().toUpperCase();
    if (!/^MV\d{8}$/.test(id)) {
      setError('Enter a valid ID like MV24001842');
      setSubmitted('');
      return;
    }
    setError('');
    setSubmitted(id);
  }

  return (
    <>
      <AnimatedHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Track' }]}
        title={<span className="display-grade display-grade-red">Track your consignment</span>}
        description={
          <>
            Enter the consignment ID from your booking SMS. Try demo IDs <strong>MV24001842</strong> or{' '}
            <strong>MV24001905</strong>.
          </>
        }
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <Reveal variant="up">
            <form className="panel form-panel" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="track-id">Consignment ID</label>
                <input
                  id="track-id"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value.toUpperCase());
                    setError('');
                  }}
                  placeholder="e.g. MV24001842"
                  autoComplete="off"
                />
                {error && <span className="form-error">{error}</span>}
              </div>
              <div style={{ marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary">
                  Track now
                </button>
              </div>
            </form>
          </Reveal>

          {submitted && !result && (
            <div className="track-result" role="status">
              <p style={{ color: 'var(--ink-soft)' }}>
                No live data for <strong>{submitted}</strong>. Double-check the ID or contact support at{' '}
                <a href="tel:18002248800">1800-224-8800</a>.
              </p>
            </div>
          )}

          {result && (
            <div className="track-result" role="status">
              <div className="track-status">{result.status}</div>
              <div className="track-meta">
                <div>
                  <strong>Route</strong>
                  <span>
                    {result.from} → {result.to}
                  </span>
                </div>
                <div>
                  <strong>ETA</strong>
                  <span>{result.eta}</span>
                </div>
                <div>
                  <strong>Vehicle</strong>
                  <span>{result.vehicle}</span>
                </div>
              </div>
              <div className="timeline">
                {result.timeline.map((item) => (
                  <div key={item.title} className="timeline-item">
                    <span className="timeline-dot" />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
