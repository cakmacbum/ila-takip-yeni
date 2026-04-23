import { Medication, MedLog } from '../types';
import { format, subDays, isSameDay } from 'date-fns';
import { Check, Globe, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../i18n';
import { useTheme } from '../theme';

interface HistoryProps {
  medications: Medication[];
  logs: MedLog[];
}

export function History({ medications, logs }: HistoryProps) {
  const { t, locale, lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Yakın geçmiş (son 7 gün)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    return subDays(new Date(), i);
  });

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto relative animate-in fade-in duration-300">
      
      {/* Header Container with Title & Lang/Theme Switchers */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{t('past_records')}</h4>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <div className="relative">
            <select 
              value={lang} 
              onChange={(e) => setLang(e.target.value as any)}
              className="appearance-none bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold py-1.5 pl-7 pr-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 outline-none cursor-pointer transition-colors"
              dir="ltr"
            >
              <option value="tr">TR 🇹🇷</option>
              <option value="en">EN 🇬🇧</option>
              <option value="ar">AR 🇸🇦</option>
            </select>
            <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>
      
      <div className="space-y-6">
        {last7Days.map(date => {
          const dateStr = format(date, 'yyyy-MM-dd');
          const dayLogs = logs.filter(l => l.date === dateStr).sort((a, b) => a.time.localeCompare(b.time));
          
          if (dayLogs.length === 0 && !isSameDay(date, new Date())) return null;

          const total = dayLogs.length;
          const taken = dayLogs.filter(l => l.status === 'taken').length;

          return (
            <div key={dateStr} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden transition-colors duration-300">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-50 dark:border-slate-800/50">
                <h3 className="text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-200">
                  {format(date, 'd MMMM, EEEE', { locale })}
                </h3>
                <div className="text-[10px] font-bold bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400 px-2 py-1 rounded uppercase tracking-wide">
                  {total > 0 ? Math.round((taken / total) * 100) : 0}% {t('adherence')}
                </div>
              </div>
              
              {dayLogs.length === 0 ? (
                <p className="text-xs text-slate-400 dark:text-slate-500">{t('no_records')}</p>
              ) : (
                <div className="space-y-3">
                  {dayLogs.map(log => {
                    const med = medications.find(m => m.id === log.medicationId);
                    if (!med) return null;
                    const isTaken = log.status === 'taken';

                    return (
                      <div key={log.id} className="flex items-center justify-between p-3 border border-slate-50 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-800/20">
                        <div className="flex items-center gap-3">
                          <div className={`flex items-center justify-center w-7 h-7 rounded shrink-0 ${isTaken ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'}`}>
                            {isTaken ? <Check className="w-4 h-4" /> : <div className="w-1.5 h-1.5 rounded-full border-slate-300 dark:border-slate-600 border"></div>}
                          </div>
                          <div>
                            <p className={`text-sm font-medium ${isTaken ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400 line-through opacity-70'}`}>
                              {med.name}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 font-medium">{log.time}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
