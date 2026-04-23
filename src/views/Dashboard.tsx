import React from 'react';
import { format } from 'date-fns';
import { Medication, MedLog } from '../types';
import { MedicationCard } from '../components/MedicationCard';
import { useLanguage } from '../i18n';

interface DashboardProps {
  medications: Medication[];
  logs: MedLog[];
  onMarkTaken: (logId: string) => void;
}

export function Dashboard({ medications, logs, onMarkTaken }: DashboardProps) {
  const { t, locale } = useLanguage();
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todaysLogs = logs.filter(l => l.date === todayStr).sort((a, b) => a.time.localeCompare(b.time));
  
  const total = todaysLogs.length;
  const taken = todaysLogs.filter(l => l.status === 'taken').length;

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto animate-in fade-in duration-300">
      <div className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t('daily_progress')}</h4>
            <h1 className="text-2xl font-light text-slate-800 dark:text-slate-100 tracking-tight">
               {format(new Date(), 'd MMMM, EEEE', { locale })}
            </h1>
          </div>
          <span className="text-4xl font-light tracking-tighter text-slate-900 dark:text-slate-100">
            {total > 0 ? Math.round((taken / total) * 100) : 0}%
          </span>
        </div>
        
        {total > 0 && (
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${(taken / total) * 100}%` }}
            />
          </div>
        )}
        <div className="mt-4 flex items-center gap-2">
           <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
             <strong className="text-slate-800 dark:text-slate-200">{taken}</strong> / {total} {t('meds_taken')}
           </p>
        </div>
      </div>

      <div className="space-y-3">
        {todaysLogs.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-dashed transition-colors duration-300">
            <p className="text-sm text-slate-400 dark:text-slate-500 font-medium">{t('no_meds_today')}</p>
          </div>
        ) : (
          todaysLogs.map(log => {
            const med = medications.find(m => m.id === log.medicationId);
            if (!med) return null;
            return (
              <MedicationCard 
                key={log.id} 
                log={log} 
                medication={med} 
                onMarkTaken={() => onMarkTaken(log.id)} 
              />
            );
          })
        )}
      </div>
    </div>
  );
}
