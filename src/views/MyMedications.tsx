import { useState } from 'react';
import { Medication } from '../types';
import { Pill, AlertCircle, Ban } from 'lucide-react';
import { useLanguage } from '../i18n';

interface MyMedicationsProps {
  medications: Medication[];
  onArchive: (medId: string) => void;
}

export function MyMedications({ medications, onArchive }: MyMedicationsProps) {
  const { t } = useLanguage();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const activeMeds = medications.filter(m => m.isActive);

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto animate-in fade-in duration-300">
      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">{t('active_treatments')}</h4>
      
      {activeMeds.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-dashed transition-colors duration-300">
          <Pill className="w-10 h-10 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-sm text-slate-400 dark:text-slate-500 font-medium whitespace-pre-wrap">{t('no_active_treatments')}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeMeds.map(med => (
            <div key={med.id} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden transition-colors duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center shrink-0"
                       style={med.color ? { backgroundColor: `${med.color}20`, color: med.color } : {}}>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: med.color || 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-200">{med.name}</h3>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{med.dosage} • {med.amount}</p>
                  </div>
                </div>
              </div>

              <div className="mb-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800/80">
                 <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">{t('intake_times')}</p>
                 <div className="flex flex-wrap gap-2">
                    {med.times.map((time, i) => (
                      <span key={i} className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg shadow-sm">
                        {time}
                      </span>
                    ))}
                 </div>
              </div>

              {confirmId === med.id ? (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-xl p-4 flex flex-col gap-3">
                  <p className="text-xs text-red-600 dark:text-red-400 font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {t('are_you_sure')}
                  </p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onArchive(med.id)}
                      className="flex-1 bg-red-600 dark:bg-red-700 text-white text-xs font-bold py-2.5 rounded-lg active:scale-95 transition-transform"
                    >
                      {t('yes_end')}
                    </button>
                    <button 
                      onClick={() => setConfirmId(null)}
                      className="flex-1 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      {t('cancel')}
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setConfirmId(med.id)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-red-500 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-900/50 transition-colors"
                >
                  <Ban className="w-4 h-4" />
                  {t('end_treatment')}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
