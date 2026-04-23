import { Home, PlusCircle, CalendarDays, Pill } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../i18n';

interface BottomNavProps {
  currentTab: string;
  onChange: (tab: string) => void;
}

export function BottomNav({ currentTab, onChange }: BottomNavProps) {
  const { t, dir } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)] dark:shadow-none z-50 overflow-visible transition-colors duration-300" dir={dir}>
      <div className="flex justify-between items-center h-16 max-w-md mx-auto px-6">
        <button
          onClick={() => onChange('home')}
          className={cn(
            "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
            currentTab === 'home' ? "text-blue-600 dark:text-blue-500" : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          )}
        >
          <Home className={cn("w-5 h-5 transition-colors", currentTab==='home' && "fill-blue-50 dark:fill-blue-900/30")} />
          <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">{t('nav_today')}</span>
        </button>

        <button
          onClick={() => onChange('meds')}
          className={cn(
            "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
            currentTab === 'meds' ? "text-blue-600 dark:text-blue-500" : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          )}
        >
          <Pill className={cn("w-5 h-5 transition-colors", currentTab==='meds' && "fill-blue-50 dark:fill-blue-900/30")} />
          <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">{t('nav_meds')}</span>
        </button>

        <div className="relative overflow-visible px-[1rem]" style={{ marginTop: '-1.5rem'}}>
          <button
            onClick={() => onChange('add')}
            className={cn(
              "text-white rounded-2xl p-3.5 shadow-xl active:scale-95 transition-transform flex items-center justify-center -translate-y-2",
              currentTab === 'add' ? "bg-slate-800 dark:bg-slate-700 shadow-slate-300 dark:shadow-slate-900/50" : "bg-blue-600 dark:bg-blue-500 shadow-blue-200 dark:shadow-blue-900/20"
            )}
          >
            <PlusCircle className="w-6 h-6" />
          </button>
        </div>

        <button
          onClick={() => onChange('history')}
          className={cn(
            "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
            currentTab === 'history' ? "text-blue-600 dark:text-blue-500" : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          )}
        >
          <CalendarDays className={cn("w-5 h-5 transition-colors", currentTab==='history' && "fill-blue-50 dark:fill-blue-900/30")} />
          <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">{t('nav_history')}</span>
        </button>
      </div>
    </nav>
  );
}
