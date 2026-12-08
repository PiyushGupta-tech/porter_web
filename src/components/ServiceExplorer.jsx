import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { ServiceIcon } from './Icons';
import { servicesByCategory } from '../data/services';
import { quoteDeskHref } from '../lib/quoteDesk';

const tabs = [
  {
    id: 'personal',
    label: 'Personal',
    blurb:
      'Household moves, vehicle transport, storage, and overseas packing—clear scope, live tracking, no mystery fees.',
  },
  {
    id: 'business',
    label: 'Business',
    blurb:
      'Corporate shifting, bulk carriers, 3PL, and fleet moves built for weekends, SLAs, and zero-drama reopenings.',
  },
];

export default function ServiceExplorer() {
  const [tab, setTab] = useState('personal');
  const [activeId, setActiveId] = useState('home-relocation');
  const [panelKey, setPanelKey] = useState(0);

  const list = useMemo(() => servicesByCategory(tab), [tab]);
  const active = list.find((item) => item.id === activeId) || list[0];
  const activeIndex = Math.max(0, list.findIndex((item) => item.id === active?.id));
  const progress = list.length ? ((activeIndex + 1) / list.length) * 100 : 0;

  function switchTab(nextTab) {
    if (nextTab === tab) return;
    const nextList = servicesByCategory(nextTab);
    setTab(nextTab);
    setActiveId(nextList[0]?.id || '');
    setPanelKey((value) => value + 1);
  }

  function selectService(id) {
    if (id === active?.id) return;
    setActiveId(id);
    setPanelKey((value) => value + 1);
  }

  return (
    <section className="section explorer-section">
      <div className="explorer-glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="explorer-intro">
          <div className="eyebrow" style={{ color: 'var(--brand-red)', justifyContent: 'center' }}>
            Service studio
          </div>
          <h2>
            Pick a lane. <em>Preview</em> the move.
          </h2>

          <div className="explorer-toggle" role="tablist" aria-label="Service category">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={`explorer-toggle-btn ${tab === item.id ? 'is-active' : ''}`}
                onClick={() => switchTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="explorer-blurb">{tabs.find((item) => item.id === tab)?.blurb}</p>
        </Reveal>

        <div className="explorer-shell">
          <div className="explorer-layout">
            <Reveal variant="left" className="explorer-grid-wrap">
              <div className="explorer-grid-label">
                <span>Select a service</span>
                <strong>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
                </strong>
              </div>

              <div className="explorer-progress" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>

              <div className="explorer-grid" role="group" aria-label="Services">
                {list.map((service, index) => {
                  const selected = service.id === active?.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      className={`explorer-tile ${selected ? 'is-active' : ''}`}
                      style={{ '--i': index }}
                      onClick={() => selectService(service.id)}
                      aria-pressed={selected}
                    >
                      <span className="explorer-tile-glow" aria-hidden="true" />
                      <span className="explorer-tile-top">
                        <span className="explorer-tile-icon">
                          <ServiceIcon name={service.icon} />
                        </span>
                        <span className="explorer-tile-index">{String(index + 1).padStart(2, '0')}</span>
                      </span>
                      <span className="explorer-tile-label">{service.title}</span>
                      <span className="explorer-tile-short">{service.short}</span>
                      <span className="explorer-tile-hint">
                        {selected ? (
                          <>
                            <span className="explorer-tile-live" aria-hidden="true" />
                            Active
                          </>
                        ) : (
                          'Select'
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal variant="right" className="explorer-panel-wrap">
              {active && (
                <article className="explorer-panel" key={panelKey}>
                  <div className="explorer-panel-media" aria-hidden="true">
                    <img src={active.image} alt="" />
                    <div className="explorer-panel-vignette" />
                  </div>
                  <div className="explorer-panel-card">
                    <div className="explorer-panel-eyebrow">
                      <span className="explorer-pulse" />
                      Movers specialty
                    </div>
                    <h3>{active.title}</h3>
                    <p>{active.description}</p>
                    <ul className="explorer-checks">
                      {active.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <div className="explorer-panel-actions">
                      <Link to={`/services/${active.id}`} className="btn btn-light">
                        View more
                      </Link>
                      <a href={quoteDeskHref(active.id)} className="btn btn-primary">
                        Get quote
                      </a>
                    </div>
                  </div>
                </article>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
