import { Medication, MedLog } from '../types';
import { format, subDays, isSameDay } from 'date-fns';
import { tr } from 'date-fns/locale';
import { Check, X } from 'lucide-react';

interface HistoryProps {
  medications: Medication[];
  logs: MedLog[];
}

export function History({ medications, logs }: HistoryProps) {
  // Yakın geçmiş (son 7 gün)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    return subDays(new Date(), i);
  });

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto">
      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">GEÇMİŞ KAYITLAR</h4>
      
      <div className="space-y-6">
        {last7Days.map(date => {
          const dateStr = format(date, 'yyyy-MM-dd');
          const dayLogs = logs.filter(l => l.date === dateStr).sort((a, b) => a.time.localeCompare(b.time));
          
          if (dayLogs.length === 0 && !isSameDay(date, new Date())) return null;

          const total = dayLogs.length;
          const taken = dayLogs.filter(l => l.status === 'taken').length;

          return (
            <div key={dateStr} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-center mb-4 pb-3">
                <h3 className="text-sm font-semibold tracking-tight text-slate-800">
                  {format(date, 'd MMMM, EEEE', { locale: tr })}
                </h3>
                <div className="text-[10px] font-bold bg-slate-50 border border-slate-100 px-2 py-1 rounded text-slate-500 uppercase tracking-wide">
                  {total > 0 ? Math.round((taken / total) * 100) : 0}% Uyum
                </div>
              </div>
              
              {dayLogs.length === 0 ? (
                <p className="text-xs text-slate-400">Kayıt yok.</p>
              ) : (
                <div className="space-y-3">
                  {dayLogs.map(log => {
                    const med = medications.find(m => m.id === log.medicationId);
                    if (!med) return null;
                    const isTaken = log.status === 'taken';

                    return (
                      <div key={log.id} className="flex items-center justify-between p-3 border border-slate-50 rounded-xl bg-slate-50/50">
                        <div className="flex items-center gap-3">
                          <div className={`flex items-center justify-center w-7 h-7 rounded shrink-0 ${isTaken ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                            {isTaken ? <Check className="w-4 h-4" /> : <div className="w-1.5 h-1.5 rounded-full border-slate-300 border"></div>}
                          </div>
                          <div>
                            <p className={`text-sm font-medium ${isTaken ? 'text-slate-800' : 'text-slate-500 line-through opacity-70'}`}>
                              {med.name}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 font-medium">{log.time}</span>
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
