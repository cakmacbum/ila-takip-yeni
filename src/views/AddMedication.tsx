import { useState, FormEvent } from 'react';
import { Medication, MealTiming } from '../types';
import { Save } from 'lucide-react';

interface AddMedicationProps {
  onAdd: (med: Omit<Medication, 'id' | 'isActive'>) => void;
  onClose: () => void;
}

const COLORS = ['#1A2B4A', '#2E7D32', '#C62828', '#E65100', '#6A1B9A', '#00838F'];

export function AddMedication({ onAdd, onClose }: AddMedicationProps) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [amount, setAmount] = useState('1 Adet');
  const [meal, setMeal] = useState<MealTiming>('after');
  const [times, setTimes] = useState<string[]>(['08:00']);
  const [color, setColor] = useState(COLORS[0]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      name,
      dosage,
      amount,
      meal,
      times: times.filter(t => t.trim() !== '').sort(),
      color
    });
    
    // Ses efekti simülasyonu eklenebilir buraya
    onClose();
  };

  const addTime = () => setTimes([...times, '12:00']);
  const updateTime = (index: number, val: string) => {
    const newTimes = [...times];
    newTimes[index] = val;
    setTimes(newTimes);
  };
  const removeTime = (index: number) => {
    setTimes(times.filter((_, i) => i !== index));
  };

  const inputClass = "w-full text-sm font-medium p-3 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-300";
  const labelClass = "block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2";

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto">
      <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">YENİ İLAÇ EKLE</h4>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className={labelClass}>İlaç Adı</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn: Parol"
            required
            className={inputClass}
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className={labelClass}>Doz (mg)</label>
            <input 
              type="text" 
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder="Örn: 500mg"
              className={inputClass}
            />
          </div>
          <div className="flex-1">
            <label className={labelClass}>Miktar</label>
            <input 
              type="text" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Örn: 1 Tablet"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Alım Zamanları</label>
          <div className="space-y-3">
            {times.map((time, idx) => (
              <div key={idx} className="flex gap-2">
                <input 
                  type="time" 
                  value={time}
                  onChange={(e) => updateTime(idx, e.target.value)}
                  className={inputClass}
                  required
                />
                {times.length > 1 && (
                  <button type="button" onClick={() => removeTime(idx)} className="px-4 border border-red-200 text-red-500 bg-red-50 hover:bg-red-100 rounded-xl text-sm font-semibold transition-colors">
                    X
                  </button>
                )}
              </div>
            ))}
            <button 
              type="button" 
              onClick={addTime}
              className="w-full py-3 border border-dashed border-slate-300 text-slate-500 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors"
            >
              + Yeni Saat
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>Tok / Aç Durumu</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'after', label: 'Tok' },
              { id: 'before', label: 'Aç' },
              { id: 'with', label: 'Yemekle' },
              { id: 'any', label: 'Fark Etmez' }
            ].map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMeal(opt.id as MealTiming)}
                className={`py-2.5 px-2 rounded-xl text-sm font-medium border transition-all ${
                  meal === opt.id 
                    ? 'border-blue-600 bg-blue-50 text-blue-700' 
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClass}>Renk Etiketi</label>
          <div className="flex gap-3">
            {COLORS.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-full transition-all flex items-center justify-center ${color === c ? 'ring-2 ring-blue-500 ring-offset-2' : 'hover:scale-110'}`}
                style={{ backgroundColor: c }}
              >
                {color === c && <div className="w-2.5 h-2.5 bg-white rounded-full opacity-80" />}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6">
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white shadow-lg shadow-blue-200 py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Save className="w-5 h-5" />
            İlacı Kaydet
          </button>
        </div>
      </form>
    </div>
  );
}
