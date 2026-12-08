import Reveal from './Reveal';
import { trustSignals } from '../data/services';

function TrustIcon({ name }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
  };

  switch (name) {
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3 5 6.2v5.3c0 4.2 2.8 7.9 7 9 4.2-1.1 7-4.8 7-9V6.2L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9S14.5 18.2 12 21c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'city':
      return (
        <svg {...common}>
          <path d="M4 20V8l6-3v15M10 20V5l10 4v11M7 11h2M7 14h2M14 12h2M14 15h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'route':
      return (
        <svg {...common}>
          <circle cx="6" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="18" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 8.5c3 0 3 7 8 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'crew':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="2.3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 18c.6-2.6 2.5-4 4.5-4s3.9 1.4 4.5 4M13 14.2c1.5-.3 3 .5 3.8 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cube':
      return (
        <svg {...common}>
          <path d="M4 8.5 12 4l8 4.5v9L12 22 4 17.5v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 12v10M4.5 8.8 12 12l7.5-3.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...common}>
          <path d="M3 7h11v10H3V7Zm11 3h4l3 3v4h-7v-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="7" cy="18" r="1.5" fill="currentColor" />
          <circle cx="17" cy="18" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'tech':
      return (
        <svg {...common}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6.2 6.2l2.1 2.1M15.7 15.7l2.1 2.1M17.8 6.2 15.7 8.3M8.3 15.7 6.2 17.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'warehouse':
      return (
        <svg {...common}>
          <path d="M3 10.5 12 4l9 6.5V20H3v-9.5ZM8 20v-6h8v6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'track':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'survey':
      return (
        <svg {...common}>
          <path d="M12 21s6.5-5 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 16 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 10h4M10 13h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'locker':
      return (
        <svg {...common}>
          <path d="M6 8h12v12H6V8Zm3 0V6a3 3 0 0 1 6 0v2M12 13v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}

export default function TrustSignals() {
  return (
    <section className="section why-trust-section">
      <div className="container">
        <Reveal className="why-trust-intro">
          <div className="eyebrow why-trust-eyebrow">Trust network</div>
          <div className="why-trust-intro-row">
            <h2>
              Why <em>Movers</em>?
            </h2>
            <p>Scale, systems, and trained crews—proof points behind every booking.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="why-trust-shell">
            <div className="why-trust-meta">
              <span>Operational proof</span>
              <strong>{String(trustSignals.length).padStart(2, '0')} signals</strong>
            </div>

            <div className="why-trust-grid">
              {trustSignals.map((item, index) => (
                <article
                  key={item.label}
                  className="why-trust-card"
                  style={{ '--i': index }}
                >
                  <div className="why-trust-card-top">
                    <span className="why-trust-icon" aria-hidden="true">
                      <TrustIcon name={item.icon} />
                    </span>
                    <span className="why-trust-index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="why-trust-card-body">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
