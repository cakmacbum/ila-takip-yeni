import { Home, PlusCircle, CalendarDays, Pill } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  currentTab: string;
  onChange: (tab: string) => void;
}

export function BottomNav({ currentTab, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)] z-50">
      <div className="flex justify-between items-center h-16 max-w-md mx-auto px-6">
        <button
          onClick={() => onChange('home')}
          className={cn(
            "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
            currentTab === 'home' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <Home className={cn("w-5 h-5", currentTab==='home' && "fill-blue-50")} />
          <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">BUGÜN</span>
        </button>

        <button
          onClick={() => onChange('meds')}
          className={cn(
            "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
            currentTab === 'meds' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <Pill className={cn("w-5 h-5", currentTab==='meds' && "fill-blue-50")} />
          <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">İLAÇLAR</span>
        </button>

        <div className="relative -mt-5 px-2">
          <button
            onClick={() => onChange('add')}
            className={cn(
              "text-white rounded-2xl p-3.5 shadow-lg active:scale-95 transition-transform flex items-center justify-center",
              currentTab === 'add' ? "bg-slate-800 shadow-slate-300" : "bg-blue-600 shadow-blue-200"
            )}
          >
            <PlusCircle className="w-6 h-6" />
          </button>
        </div>

        <button
          onClick={() => onChange('history')}
          className={cn(
            "flex flex-col items-center justify-center w-14 h-full gap-1 transition-colors",
            currentTab === 'history' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <CalendarDays className={cn("w-5 h-5", currentTab==='history' && "fill-blue-50")} />
          <span className="text-[9px] font-bold tracking-widest uppercase mt-0.5">GEÇMİŞ</span>
        </button>
      </div>
    </nav>
  );
}
