import { useState, FormEvent } from 'react';
import { Medication, MealTiming } from '../types';
import { Save } from 'lucide-react';
import { useLanguage } from '../i18n';

interface AddMedicationProps {
  onAdd: (med: Omit<Medication, 'id' | 'isActive'>) => void;
  onClose: () => void;
}

const COLORS = ['#1A2B4A', '#2E7D32', '#C62828', '#E65100', '#6A1B9A', '#00838F'];

export function AddMedication({ onAdd, onClose }: AddMedicationProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [amount, setAmount] = useState('');
  const [meal, setMeal] = useState<MealTiming>('after');
  const [times, setTimes] = useState<string[]>(['08:00']);
  const [color, setColor] = useState(COLORS[0]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      name,
      dosage,
      amount: amount || '1',
      meal,
      times: times.filter(t => t.trim() !== '').sort(),
      color
    });
    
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

  const inputClass = "w-full text-sm font-medium p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 rounded-xl focus:border-blue-500 dark:focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600";
  const labelClass = "block text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2";

  const mealOptions = [
    { id: 'after', label: t('after_meal') },
    { id: 'before', label: t('before_meal') },
    { id: 'with', label: t('with_meal') },
    { id: 'any', label: t('anytime') }
  ];

  return (
    <div className="pb-28 pt-8 px-6 max-w-md mx-auto animate-in fade-in duration-300">
      <h4 className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">{t('add_new_med')}</h4>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className={labelClass}>{t('med_name')}</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('med_name_ph')}
            required
            className={inputClass}
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className={labelClass}>{t('dosage')}</label>
            <input 
              type="text" 
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder={t('dosage_ph')}
              className={inputClass}
            />
          </div>
          <div className="flex-1">
            <label className={labelClass}>{t('amount')}</label>
            <input 
              type="text" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={t('amount_ph')}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>{t('intake_times_label')}</label>
          <div className="space-y-3">
            {times.map((time, idx) => (
              <div key={idx} className="flex gap-2">
                <input 
                  type="time" 
                  value={time}
                  onChange={(e) => updateTime(idx, e.target.value)}
                  className={`${inputClass} !text-slate-900 dark:!text-slate-100 [&::-webkit-calendar-picker-indicator]:dark:invert`}
                  required
                />
                {times.length > 1 && (
                  <button type="button" onClick={() => removeTime(idx)} className="px-4 border border-red-200 dark:border-red-900/50 text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-xl text-sm font-semibold transition-colors">
                    X
                  </button>
                )}
              </div>
            ))}
            <button 
              type="button" 
              onClick={addTime}
              className="w-full py-3 border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm font-medium rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              {t('new_time')}
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>{t('meal_timing')}</label>
          <div className="grid grid-cols-2 gap-2">
            {mealOptions.map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMeal(opt.id as MealTiming)}
                className={`py-2.5 px-2 rounded-xl text-sm font-medium border transition-all ${
                  meal === opt.id 
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' 
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClass}>{t('color_label')}</label>
          <div className="flex gap-3">
            {COLORS.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-full transition-all flex items-center justify-center ${color === c ? 'ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-950' : 'hover:scale-110'}`}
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
            className="w-full bg-blue-600 dark:bg-blue-500 text-white shadow-lg shadow-blue-200 dark:shadow-none py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Save className="w-5 h-5" />
            {t('save_med')}
          </button>
        </div>
      </form>
    </div>
  );
}
