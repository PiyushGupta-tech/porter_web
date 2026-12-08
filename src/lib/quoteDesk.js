/** Absolute href to the home Quote desk (works with Vite `base`). */
export function quoteDeskHref(serviceId) {
  const base = import.meta.env.BASE_URL || '/';
  const normalized = base.endsWith('/') ? base : `${base}/`;
  const query = serviceId ? `?service=${encodeURIComponent(serviceId)}` : '';
  return `${normalized}${query}#quote-desk`;
}

/** React Router `to` value for in-app navigation to the Quote desk. */
export function quoteDeskTo(serviceId) {
  return {
    pathname: '/',
    search: serviceId ? `?service=${encodeURIComponent(serviceId)}` : '',
    hash: 'quote-desk',
  };
}
