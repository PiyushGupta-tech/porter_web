import AnimatedHero from '../components/AnimatedHero';
import Reveal from '../components/Reveal';
import { advantages } from '../data/testimonials';
import { stats } from '../data/services';
import { quoteDeskHref } from '../lib/quoteDesk';

const values = [
  {
    title: 'Clarity',
    text: 'Quotes list labour, packing, transit, and storage line by line before you pay a token.',
  },
  {
    title: 'Care',
    text: 'Crews train on fragile handling and load sequencing—not just speed.',
  },
  {
    title: 'Continuity',
    text: 'The same coordinator stays with your booking from survey to claims close-out.',
  },
];

export default function About() {
  return (
    <>
      <AnimatedHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        title="Built for people who hate moving day surprises"
        description="Movers started as a regional household carrier and grew into a pan-India relocation network with GPS fleet ops, warehousing partners, and overseas agents."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split">
          <Reveal variant="left">
            <div className="split-media">
              <img
                src="https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=1200&q=80"
                alt="Warehouse and logistics operations"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={100} variant="right">
            <div className="split-copy">
              <div className="eyebrow" style={{ color: 'var(--teal)' }}>
                Our approach
              </div>
              <h2>Relocation should feel like a project plan, not a gamble.</h2>
              <p>
                We standardise packing materials, inventory sheets, and checkpoint messaging so every corridor—from
                Gurugram–Bengaluru to Chennai–Kochi—runs on the same playbook.
              </p>
              <p>
                Corporate accounts get weekend windows and desk-mapping. Families get patient unpacking support and a
                claims desk that answers the same day.
              </p>
              <a href={quoteDeskHref()} className="btn btn-primary">
                Plan your move
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stats-row">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80} variant="scale">
                <div className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 90} variant="up">
                <article className="value-card">
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="advantages-grid" style={{ marginTop: '1.2rem' }}>
            {advantages.map((item, index) => (
              <Reveal key={item.title} delay={index * 70} variant={index % 2 === 0 ? 'left' : 'right'}>
                <article className="advantage-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
