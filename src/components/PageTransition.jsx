import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }) {
  const location = useLocation();

  return (
    <>
      <div className="route-veil is-active" key={`veil-${location.pathname}`} aria-hidden="true" />
      <div className="page-transition" key={location.pathname}>
        {children}
      </div>
    </>
  );
}
