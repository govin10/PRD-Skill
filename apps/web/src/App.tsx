import { BusyOverlay, Toast } from './components/ui/Feedback';
import { ScenarioPanel } from './components/layout/ScenarioPanel';
import { ConfirmPage } from './pages/ConfirmPage';
import { DetailPage } from './pages/DetailPage';
import { HelpPage } from './pages/HelpPage';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import { IssuePage } from './pages/IssuePage';
import { PinPage } from './pages/PinPage';
import { ResultPage } from './pages/ResultPage';
import { SupportPage } from './pages/SupportPage';
import { TransferPage } from './pages/TransferPage';
import { useFlow } from './state/flow';
import { useNav } from './state/navigation';

function CurrentPage() {
  const { route } = useNav();
  switch (route.name) {
    case 'home': return <HomePage />;
    case 'transfer': return <TransferPage />;
    case 'confirm': return <ConfirmPage />;
    case 'pin': return <PinPage />;
    case 'result': return <ResultPage id={route.id} />;
    case 'issue': return <IssuePage id={route.id} />;
    case 'detail': return <DetailPage id={route.id} />;
    case 'history': return <HistoryPage />;
    case 'help': return <HelpPage txId={route.txId} />;
    case 'support': return <SupportPage txId={route.txId} />;
  }
}

export default function App() {
  const { busy, toast } = useFlow();
  const wide = typeof window !== 'undefined' && window.matchMedia?.('(min-width: 641px)').matches;
  return (
    <div className="stage">
      <ScenarioPanel defaultOpen={!!wide} />
      <main className="phone" aria-label="Prototipe aplikasi">
        <div className="app">
          <CurrentPage />
          {busy && <BusyOverlay mode={busy} />}
          {toast && <Toast message={toast} />}
        </div>
      </main>
    </div>
  );
}
