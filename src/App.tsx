import { useState, useEffect } from 'react';
import { useMedStore } from './store';
import { useLanguage } from './i18n';
import { Dashboard } from './views/Dashboard';
import { AddMedication } from './views/AddMedication';
import { History } from './views/History';
import { MyMedications } from './views/MyMedications';
import { BottomNav } from './components/BottomNav';
import { BellRing } from 'lucide-react';

export default function App() {
  const { medications, logs, addMedication, archiveMedication, markLog } = useMedStore();
  const { t, dir } = useLanguage();
  const [currentTab, setCurrentTab] = useState('home');
  const [alarmTime, setAlarmTime] = useState<string | null>(null);

  useEffect(() => {
    const checkAlarms = () => {
      const now = new Date();
      const currentHhMm = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      const todayStr = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,'0')}-${now.getDate().toString().padStart(2,'0')}`;
      
      const hasPendingNow = logs.some(l => 
        l.date === todayStr && 
        l.status === 'pending' && 
        l.time === currentHhMm
      );

      if (hasPendingNow && alarmTime !== currentHhMm) {
        setAlarmTime(currentHhMm);
      } else if (!hasPendingNow && alarmTime === currentHhMm) {
        setAlarmTime(null);
      }
    };

    checkAlarms();
    const interval = setInterval(checkAlarms, 30000); 
    return () => clearInterval(interval);
  }, [logs, alarmTime]);

  const handleAddMedication = (med: Parameters<typeof addMedication>[0]) => {
    addMedication(med);
    setCurrentTab('home');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans relative transition-colors duration-300" dir={dir}>
      
      {/* Alarm Bar */}
      {alarmTime && (
        <div className="fixed top-0 left-0 right-0 bg-blue-600 text-white p-4 shadow-lg z-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <BellRing className="w-6 h-6 animate-bounce shrink-0" />
             <p className="text-sm font-bold">{t('alarm_time')} {alarmTime} {t('alarm_msg')}</p>
          </div>
          <button onClick={() => setAlarmTime(null)} className="text-blue-200 hover:text-white font-bold text-xl px-2">×</button>
        </div>
      )}

      <main className="min-h-screen pb-20">
        {currentTab === 'home' && (
          <Dashboard 
            medications={medications} 
            logs={logs} 
            onMarkTaken={(logId) => markLog(logId, 'taken')} 
          />
        )}
        {currentTab === 'meds' && (
          <MyMedications 
            medications={medications}
            onArchive={archiveMedication}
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

