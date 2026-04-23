import { useState } from 'react';
import { useMedStore } from './store';
import { Dashboard } from './views/Dashboard';
import { AddMedication } from './views/AddMedication';
import { History } from './views/History';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const { medications, logs, addMedication, markLog } = useMedStore();
  const [currentTab, setCurrentTab] = useState('home');

  const handleAddMedication = (med: Parameters<typeof addMedication>[0]) => {
    addMedication(med);
    setCurrentTab('home');
  };

  return (
    <div className="min-h-screen bg-[var(--color-background-light)] text-slate-900 font-sans">
      <main className="min-h-screen">
        {currentTab === 'home' && (
          <Dashboard 
            medications={medications} 
            logs={logs} 
            onMarkTaken={(logId) => markLog(logId, 'taken')} 
          />
        )}
        {currentTab === 'add' && (
          <AddMedication 
            onAdd={handleAddMedication} 
            onClose={() => setCurrentTab('home')} 
          />
        )}
        {currentTab === 'history' && (
          <History 
            medications={medications} 
            logs={logs} 
          />
        )}
      </main>
      
      <BottomNav currentTab={currentTab} onChange={setCurrentTab} />
    </div>
  );
}
