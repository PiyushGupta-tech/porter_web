import { useEffect } from 'react';
import { quoteDeskHref } from '../lib/quoteDesk';

/** Legacy /quote route — send users to the home Quote desk. */
export default function Quote() {
  useEffect(() => {
    window.location.replace(quoteDeskHref());
  }, []);

  return (
    <div className="section" style={{ minHeight: '40vh', display: 'grid', placeItems: 'center' }}>
      <p style={{ color: 'var(--muted)', fontWeight: 600 }}>Opening quote desk…</p>
    </div>
  );
}
