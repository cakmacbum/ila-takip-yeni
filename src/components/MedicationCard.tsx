import React from 'react';
import { Check, Clock, Pill } from 'lucide-react';
import { cn } from '../lib/utils';
import { Medication, MedLog } from '../types';

interface MedicationCardProps {
  key?: React.Key;
  log: MedLog;
  medication: Medication;
  onMarkTaken: () => void;
}

export function MedicationCard({ log, medication, onMarkTaken }: MedicationCardProps) {
  const isTaken = log.status === 'taken';

  const getMealText = (meal: string) => {
    switch (meal) {
      case 'before': return 'Aç karnına';
      case 'after': return 'Tok karnına';
      case 'with': return 'Yemekle birlikte';
      default: return 'Fark etmez';
    }
  };

  return (
    <div className={cn(
      "flex items-center justify-between p-4 mb-3 border border-slate-100 rounded-xl bg-white transition-all duration-300",
      isTaken ? "opacity-60" : "shadow-sm"
    )}>
      <div className="flex items-center gap-4">
        <div 
          className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center shrink-0",
            isTaken ? "bg-slate-50 text-slate-400" : "bg-blue-50 text-blue-600"
          )}
          style={!isTaken && medication.color ? { backgroundColor: `${medication.color}15`, color: medication.color } : {}}
        >
          {isTaken ? <Check className="w-5 h-5" /> : <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: medication.color || 'var(--color-primary)' }} />}
        </div>
        <div>
          <h3 className={cn(
            "text-[16px] font-semibold tracking-tight",
            isTaken ? "line-through text-slate-400" : "text-slate-800"
          )}>
            {medication.name}
          </h3>
          <div className="flex items-center gap-1.5 mt-0.5">
             <span className={cn("text-[12px] font-medium", isTaken ? "text-slate-400" : "text-slate-600")}>{log.time}</span>
             <span className="text-slate-300 text-[10px]">●</span>
             <span className="text-[12px] text-slate-400">{medication.amount}</span>
             <span className="text-slate-300 text-[10px]">●</span>
             <span className="text-[12px] text-slate-400">{getMealText(medication.meal)}</span>
          </div>
        </div>
      </div>
      
      {!isTaken && (
        <button
          onClick={onMarkTaken}
          className="shrink-0 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 active:scale-95 transition-all ml-2"
        >
          İçtim
        </button>
      )}
    </div>
  );
}
