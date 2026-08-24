import { useEffect, useState, type ReactNode } from 'react';
import { hashForRoute, useRoute, type Route } from '../lib/router';
import { AlertIcon, ChecklistIcon, HomeIcon, PersonIcon } from './icons';

const TABS: { route: Route; label: string; Icon: (p: { className?: string }) => JSX.Element }[] = [
  { route: 'beranda', label: 'Beranda', Icon: HomeIcon },
  { route: 'checklist', label: 'Checklist', Icon: ChecklistIcon },
  { route: 'bahaya', label: 'Tanda Bahaya', Icon: AlertIcon },
  { route: 'profil', label: 'Profil', Icon: PersonIcon }
];

function useOnline(): boolean {
  const [online, setOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return online;
}

export function OfflineBanner() {
  const online = useOnline();
  if (online) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-prego-gold/20 text-prego-ink text-sm px-4 py-2 text-center border-b border-prego-gold/40"
    >
      Mode offline — konten dan data Anda tetap tersimpan di perangkat ini.
    </div>
  );
}

function BottomNav({ route, navigate }: { route: Route; navigate: (r: Route) => void }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 inset-x-0 bg-prego-paper border-t border-prego-line z-40"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="max-w-2xl mx-auto grid grid-cols-4">
        {TABS.map(({ route: r, label, Icon }) => {
          const active = route === r;
          return (
            <li key={r}>
              <a
                href={hashForRoute(r)}
                aria-current={active ? 'page' : undefined}
                onClick={() => navigate(r)}
                className={`flex flex-col items-center gap-1 py-2 text-[11px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prego-plum ${
                  active ? 'text-prego-plum' : 'text-prego-muted'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [route, navigate] = useRoute();
  const activeTab = route === 'contoh' ? 'beranda' : route;
  return (
    <div className="min-h-dvh bg-prego-cream flex flex-col">
      <OfflineBanner />
      <header className="bg-prego-cream/95 backdrop-blur border-b border-prego-line">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <img src="/icon.png" alt="Logo PREGO" className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-bold text-prego-plum leading-tight text-lg">PREGO</p>
            <p className="text-prego-pink text-xs font-semibold">Go Pregnant</p>
          </div>
        </div>
      </header>
      <main id="konten" className="flex-1 max-w-2xl w-full mx-auto px-4 py-4 pb-24">
        {children}
      </main>
      <BottomNav route={activeTab} navigate={navigate} />
    </div>
  );
}
