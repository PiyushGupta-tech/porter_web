export default function BrandLogo({ className = '' }) {
  return (
    <span className={`brand-wordmark ${className}`.trim()} aria-hidden="true">
      <span className="brand-move">MOVE</span>
      <span className="brand-rs">RS</span>
    </span>
  );
}
