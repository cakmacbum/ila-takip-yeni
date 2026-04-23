import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { tr, enUS, ar } from 'date-fns/locale';

export const locales = { tr, en: enUS, ar };

export type Language = 'tr' | 'en' | 'ar';

export const translations = {
  tr: {
    daily_progress: 'GÜNLÜK İLERLEME',
    meds_taken: 'ilaç alındı',
    no_meds_today: 'Bugün planlanmış ilaç bulunmuyor.',
    taken: 'Alındı',
    mark_taken: 'İçtim',
    active_treatments: 'AKTİF TEDAVİLERİM',
    no_active_treatments: 'Şu an devam eden bir\nilaç tedaviniz bulunmuyor.',
    intake_times: 'ALIM SAATLERİ',
    end_treatment: 'Tedaviyi Bitir',
    are_you_sure: 'Bunu silerseniz yarından itibaren bu ilaç karşınıza çıkmayacak. (Eski kayıtlarınız silinmez.) Emin misiniz?',
    yes_end: 'Evet, Bitir',
    cancel: 'İptal',
    add_new_med: 'YENİ İLAÇ EKLE',
    med_name: 'İlaç Adı',
    med_name_ph: 'Örn: Parol',
    dosage: 'Doz (mg)',
    dosage_ph: 'Örn: 500mg',
    amount: 'Miktar',
    amount_ph: 'Örn: 1 Tablet',
    intake_times_label: 'Alım Zamanları',
    new_time: '+ Yeni Saat',
    meal_timing: 'Tok / Aç Durumu',
    after_meal: 'Tok',
    before_meal: 'Aç',
    with_meal: 'Yemekle',
    anytime: 'Fark Etmez',
    color_label: 'Renk Etiketi',
    save_med: 'İlacı Kaydet',
    past_records: 'GEÇMİŞ KAYITLAR',
    adherence: 'Uyum',
    no_records: 'Kayıt yok.',
    nav_today: 'BUGÜN',
    nav_meds: 'İLAÇLAR',
    nav_history: 'GEÇMİŞ',
    alarm_time: 'Saat:',
    alarm_msg: '— İlaç Alma Vakti Geldi!'
  },
  en: {
    daily_progress: 'DAILY PROGRESS',
    meds_taken: 'meds taken',
    no_meds_today: 'No medications scheduled for today.',
    taken: 'Taken',
    mark_taken: 'Take',
    active_treatments: 'ACTIVE TREATMENTS',
    no_active_treatments: 'You have no active\nmedication treatments right now.',
    intake_times: 'INTAKE TIMES',
    end_treatment: 'End Treatment',
    are_you_sure: 'If deleted, this med will no longer appear starting tomorrow. (Past records are kept.) Are you sure?',
    yes_end: 'Yes, End',
    cancel: 'Cancel',
    add_new_med: 'ADD NEW MEDICATION',
    med_name: 'Medication Name',
    med_name_ph: 'e.g. Aspirin',
    dosage: 'Dosage (mg)',
    dosage_ph: 'e.g. 500mg',
    amount: 'Amount',
    amount_ph: 'e.g. 1 Pill',
    intake_times_label: 'Intake Times',
    new_time: '+ New Time',
    meal_timing: 'Meal Timing',
    after_meal: 'After Meal',
    before_meal: 'Before',
    with_meal: 'With Meal',
    anytime: 'Anytime',
    color_label: 'Color Label',
    save_med: 'Save Medication',
    past_records: 'PAST RECORDS',
    adherence: 'Adherence',
    no_records: 'No records.',
    nav_today: 'TODAY',
    nav_meds: 'MEDS',
    nav_history: 'HISTORY',
    alarm_time: 'Time:',
    alarm_msg: '— Time to take your medication!'
  },
  ar: {
    daily_progress: 'التقدم اليومي',
    meds_taken: 'أدوية أُخذت',
    no_meds_today: 'لا توجد أدوية مقررة اليوم.',
    taken: 'أُخذ',
    mark_taken: 'أخذته',
    active_treatments: 'علاجاتي النشطة',
    no_active_treatments: 'ليس لديك أي علاجات\nدوائية مستمرة حاليًا.',
    intake_times: 'أوقات الجرعة',
    end_treatment: 'إنهاء العلاج',
    are_you_sure: 'إذا قمت بإنهائه، فلن يظهر هذا الدواء غدًا. (تظل السجلات القديمة محفوظة). هل أنت متأكد؟',
    yes_end: 'نعم، قم بالإنهاء',
    cancel: 'إلغاء',
    add_new_med: 'إضافة دواء جديد',
    med_name: 'اسم الدواء',
    med_name_ph: 'مثال: باراسيتامول',
    dosage: 'الجرعة (ملغ)',
    dosage_ph: 'مثال: ٥٠٠ ملغ',
    amount: 'الكمية',
    amount_ph: 'مثال: حبة واحدة',
    intake_times_label: 'أوقات الجرعة',
    new_time: '+ وقت جديد',
    meal_timing: 'توقيت الوجبة',
    after_meal: 'بعد الأكل',
    before_meal: 'قبل الأكل',
    with_meal: 'مع الأكل',
    anytime: 'في أي وقت',
    color_label: 'بطاقة اللون',
    save_med: 'حفظ الدواء',
    past_records: 'السجلات السابقة',
    adherence: 'الالتزام',
    no_records: 'لا توجد سجلات.',
    nav_today: 'اليوم',
    nav_meds: 'أدويتي',
    nav_history: 'السجل',
    alarm_time: 'الوقت:',
    alarm_msg: '— حان وقت أخذ الدواء!'
  }
};

export type TranslationKeys = keyof typeof translations.tr;

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: TranslationKeys) => string;
  locale: any;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('medtrack_lang') as Language) || 'tr';
  });

  useEffect(() => {
    localStorage.setItem('medtrack_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: TranslationKeys) => translations[lang]?.[key] || translations['tr'][key];

  return React.createElement(
    LanguageContext.Provider, 
    { value: { lang, setLang, t, locale: locales[lang], dir: lang === 'ar' ? 'rtl' : 'ltr' } }, 
    children
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
