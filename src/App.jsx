import DashboardShell from './components/DashboardShell';
import BentoGrid from './components/BentoGrid';

function App() {
  return (
    // We wrap the BentoGrid inside the DashboardShell
    <DashboardShell>
      <BentoGrid />
    </DashboardShell>
  );
}

export default App;