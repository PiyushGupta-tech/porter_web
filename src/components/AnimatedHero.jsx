import { Link } from 'react-router-dom';

export default function AnimatedHero({
  crumbs = [],
  title,
  description,
  align = 'left',
  children,
}) {
  return (
    <section className={`page-hero anim-hero graded-hero ${align === 'center' ? 'page-hero-center' : ''}`}>
      <div className="page-hero-glow" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="container">
        {crumbs.length > 0 && (
          <div className="breadcrumb anim-hero-item" style={{ '--i': 0 }}>
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="breadcrumb-piece">
                {index > 0 && <span>/</span>}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </span>
            ))}
          </div>
        )}
        <h1 className="anim-hero-item" style={{ '--i': 1 }}>
          {typeof title === 'string' ? <span className="display-grade">{title}</span> : title}
        </h1>
        {description && (
          <p className="anim-hero-item" style={{ '--i': 2 }}>
            {description}
          </p>
        )}
        {children && (
          <div className="anim-hero-item" style={{ '--i': 3 }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
