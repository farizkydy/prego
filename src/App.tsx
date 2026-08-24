import { AppProvider, useApp } from './state/AppContext';
import { AppShell } from './components/AppShell';
import { Onboarding } from './views/Onboarding';
import { Dashboard } from './views/Dashboard';
import { ChecklistView } from './views/ChecklistView';
import { DangerView } from './views/DangerView';
import { ProfileView } from './views/ProfileView';
import { useRoute } from './lib/router';

function Main() {
  const { state } = useApp();
  const [route] = useRoute();

  if (!state.onboarded && route !== 'contoh') {
    return <Onboarding onExitDemo={() => undefined} />;
  }

  switch (route) {
    case 'contoh':
      return <Dashboard demo demoWeek={12} />;
    case 'checklist':
      return state.onboarded ? <ChecklistView /> : <Onboarding onExitDemo={() => undefined} />;
    case 'bahaya':
      return <DangerView />;
    case 'profil':
      return state.onboarded ? <ProfileView /> : <Onboarding onExitDemo={() => undefined} />;
    default:
      return <Dashboard />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppShell>
        <Main />
      </AppShell>
    </AppProvider>
  );
}
