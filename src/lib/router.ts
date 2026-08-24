import { useEffect, useState } from 'react';

export type Route = 'beranda' | 'checklist' | 'bahaya' | 'profil' | 'contoh';

export function routeFromHash(hash: string): Route {
  const h = hash.replace(/^#\/?/, '').split('?')[0];
  switch (h) {
    case 'checklist':
      return 'checklist';
    case 'bahaya':
      return 'bahaya';
    case 'profil':
      return 'profil';
    case 'contoh':
      return 'contoh';
    default:
      return 'beranda';
  }
}

export function hashForRoute(route: Route): string {
  return route === 'beranda' ? '#/' : `#/${route}`;
}

export function useRoute(): [Route, (route: Route) => void] {
  const [route, setRoute] = useState<Route>(() => routeFromHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  const navigate = (next: Route) => {
    window.location.hash = hashForRoute(next);
  };
  return [route, navigate];
}
