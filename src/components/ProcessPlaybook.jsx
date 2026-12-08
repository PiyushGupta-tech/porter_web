import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { processSteps } from '../data/services';
import { quoteDeskHref } from '../lib/quoteDesk';

const stepIcons = {
  '01': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 19V7.8c0-.5.3-.9.7-1.1L11 3.4c.6-.3 1.4-.3 2 0l6.3 3.3c.4.2.7.6.7 1.1V19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M9 19v-5h6v5M4 19h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  '02': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 12v8M4 8.5l8 3.5 8-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  '03': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  '04': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12.5 10 17l9-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
};

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function ProcessPlaybook() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = processSteps[active] || processSteps[0];
  const progress = ((active + 1) / processSteps.length) * 100;

  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % processSteps.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="section process-section">
      <div className="process-glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="process-intro">
          <div className="eyebrow" style={{ color: 'var(--brand-red)' }}>
            Move playbook
          </div>
          <div className="process-intro-row">
            <h2>
              How a Movers move <em>works</em>
            </h2>
            <p>Four steps from first call to final placement—no black boxes in between.</p>
          </div>
        </Reveal>

        <Reveal>
          <div
            className="process-shell"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
            }}
          >
            <div className="process-stagebar">
              <div className="process-stagebar-copy">
                <span className="process-stage-live" aria-hidden="true" />
                <strong>
                  Stage {current.step} · {current.title}
                </strong>
                <span>{current.cue}</span>
              </div>
              <div className="process-progress" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="process-rail" aria-hidden="true">
              <span className="process-rail-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="process-grid" role="tablist" aria-label="Move stages">
              {processSteps.map((step, index) => {
                const selected = index === active;
                return (
                  <button
                    key={step.step}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`process-card ${selected ? 'is-active' : ''}`}
                    style={{ '--i': index }}
                    onClick={() => setActive(index)}
                  >
                    <span className="process-card-glow" aria-hidden="true" />
                    <span className="process-card-top">
                      <span className="process-icon">{stepIcons[step.step]}</span>
                      <span className="step">{step.step}</span>
                    </span>
                    <span className="process-card-short">{step.short}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <span className="process-next">
                      {selected ? (
                        <>
                          <span className="process-dot" aria-hidden="true" />
                          Now
                        </>
                      ) : index < processSteps.length - 1 ? (
                        'Next'
                      ) : (
                        'Done'
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="process-spotlight" key={current.step}>
              <div className="process-spotlight-copy">
                <div className="process-spotlight-eyebrow">
                  <span className="process-dot" aria-hidden="true" />
                  Playing stage {current.step} of {String(processSteps.length).padStart(2, '0')}
                </div>
                <h3>{current.title}</h3>
                <p>{current.text}</p>
              </div>
              <div className="process-spotlight-actions">
                <a href={quoteDeskHref()} className="btn btn-primary">
                  Start with a quote
                </a>
                <Link to="/track" className="btn btn-ghost">
                  Track a move
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
