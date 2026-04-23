import { useState } from 'react';
import { Medication } from '../types';
import { Pill, AlertCircle, Ban } from 'lucide-react';

interface MyMedicationsProps {
  medications: Medication[];
  onArchive: (medId: string) => void;
}

export function MyMedications({ medications, onArchive }: MyMedicationsProps) {
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const activeMeds = medications.filter(m => m.isActive);

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto">
      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">AKTİF TEDAVİLERİM</h4>
      
      {activeMeds.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-slate-100 border-dashed">
          <Pill className="w-10 h-10 text-slate-200 mx-auto mb-3" />
          <p className="text-sm text-slate-400 font-medium">Şu an devam eden bir<br/>ilaç tedaviniz bulunmuyor.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeMeds.map(med => (
            <div key={med.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0"
                       style={med.color ? { backgroundColor: `${med.color}15`, color: med.color } : {}}>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: med.color || 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-800">{med.name}</h3>
                    <p className="text-xs font-medium text-slate-500">{med.dosage} • {med.amount}</p>
                  </div>
                </div>
              </div>

              <div className="mb-5 bg-slate-50 rounded-xl p-3 border border-slate-100">
                 <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">ALIM SAATLERİ</p>
                 <div className="flex flex-wrap gap-2">
                    {med.times.map((t, i) => (
                      <span key={i} className="px-2 py-1 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-lg shadow-sm">
                        {t}
                      </span>
                    ))}
                 </div>
              </div>

              {confirmId === med.id ? (
                <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex flex-col gap-3">
                  <p className="text-xs text-red-600 font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Bunu silerseniz yarından itibaren bu ilaç karşınıza çıkmayacak. (Eski kayıtlarınız silinmez.) Emin misiniz?
                  </p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onArchive(med.id)}
                      className="flex-1 bg-red-600 text-white text-xs font-bold py-2.5 rounded-lg active:scale-95 transition-transform"
                    >
                      Evet, Bitir
                    </button>
                    <button 
                      onClick={() => setConfirmId(null)}
                      className="flex-1 bg-white text-slate-600 border border-slate-200 text-xs font-bold py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      İptal
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setConfirmId(med.id)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-slate-500 border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-red-500 hover:border-red-200 transition-colors"
                >
                  <Ban className="w-4 h-4" />
                  Tedaviyi Bitir
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
