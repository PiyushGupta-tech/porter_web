const markSrc = `${import.meta.env.BASE_URL}movers-mark.png`;

export default function BrandLogo({ className = '', alt = 'Movers' }) {
  return (
    <span className={`brand-logo ${className}`.trim()}>
      <img src={markSrc} alt="" className="brand-logo-mark" width={80} height={60} decoding="async" />
      <span className="brand-logo-word" aria-label={alt}>
        Movers
      </span>
    </span>
  );
}
