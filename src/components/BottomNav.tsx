import { Home, PlusCircle, CalendarDays } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  currentTab: string;
  onChange: (tab: string) => void;
}

export function BottomNav({ currentTab, onChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-4 z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto relative px-2">
        <button
          onClick={() => onChange('home')}
          className={cn(
            "flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors",
            currentTab === 'home' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold tracking-widest uppercase mt-0.5">BUGÜN</span>
        </button>

        <button
          onClick={() => onChange('add')}
          className="flex flex-col items-center justify-center flex-1 h-full -mt-5 relative shrink-0 px-4"
        >
          <div className="bg-blue-600 text-white rounded-2xl p-3.5 shadow-lg shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center">
            <PlusCircle className="w-6 h-6" />
          </div>
        </button>

        <button
          onClick={() => onChange('history')}
          className={cn(
            "flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors",
            currentTab === 'history' ? "text-blue-600" : "text-slate-400 hover:text-slate-600"
          )}
        >
          <CalendarDays className="w-5 h-5" />
          <span className="text-[10px] font-bold tracking-widest uppercase mt-0.5">GEÇMİŞ</span>
        </button>
      </div>
    </nav>
  );
}
