import React from 'react';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { Medication, MedLog } from '../types';
import { useLanguage } from '../i18n';

interface MedicationCardProps {
  key?: React.Key;
  log: MedLog;
  medication: Medication;
  onMarkTaken: () => void;
}

export function MedicationCard({ log, medication, onMarkTaken }: MedicationCardProps) {
  const { t } = useLanguage();
  const isTaken = log.status === 'taken';

  const getMealText = (meal: string) => {
    switch (meal) {
      case 'before': return t('before_meal');
      case 'after': return t('after_meal');
      case 'with': return t('with_meal');
      default: return t('anytime');
    }
  };

  return (
    <div className={cn(
      "flex items-center justify-between p-4 mb-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 transition-all duration-300",
      isTaken ? "opacity-60" : "shadow-sm"
    )}>
      <div className="flex items-center gap-4">
        <div 
          className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center shrink-0",
            isTaken ? "bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500" : "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
          )}
          style={!isTaken && medication.color ? { backgroundColor: `${medication.color}20`, color: medication.color } : {}}
        >
          {isTaken ? <Check className="w-5 h-5" /> : <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: medication.color || 'var(--color-primary)' }} />}
        </div>
        <div>
          <h3 className={cn(
            "text-[16px] font-semibold tracking-tight",
            isTaken ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-800 dark:text-slate-200"
          )}>
            {medication.name}
          </h3>
          <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
             <span className={cn("text-[12px] font-medium shrink-0", isTaken ? "text-slate-400 dark:text-slate-500" : "text-slate-600 dark:text-slate-400")}>{log.time}</span>
             <span className="text-slate-300 dark:text-slate-600 text-[10px]">●</span>
             <span className="text-[12px] text-slate-400 dark:text-slate-500 shrink-0">{medication.amount}</span>
             <span className="text-slate-300 dark:text-slate-600 text-[10px]">●</span>
             <span className="text-[12px] text-slate-400 dark:text-slate-500 shrink-0">{getMealText(medication.meal)}</span>
          </div>
        </div>
      </div>
      
      {!isTaken && (
        <button
          onClick={onMarkTaken}
          className="shrink-0 px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 active:scale-95 transition-all ms-2"
        >
          {t('mark_taken')}
        </button>
      )}
    </div>
  );
}
